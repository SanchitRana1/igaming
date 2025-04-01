import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  gameLimitStart,
  getUpdateLimitStart,
  getUpdateSelfExecuionStart,
} from '../../../redux-saga/casino/responsibleGambling/responsibleGambling.redux';

const limitTypeOptions = [
  { value: 'loss', label: 'Loss' },
  { value: 'wager', label: 'Wager' },
  { value: 'deposit', label: 'Deposit' },
  { value: 'bet', label: 'Bet' },
];

const limitPeriodOptions = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

const keyMapping = {
  loss: {
    day: 'dailyLossLimit',
    week: 'weeklyLossLimit',
    month: 'monthlyLossLimit',
  },
  wager: {
    day: 'dailyBetLimit',
    week: 'weeklyBetLimit',
    month: 'monthlyBetLimit',
  },
  deposit: {
    day: 'dailyDepositLimit',
    week: 'weeklyDepositLimit',
    month: 'monthlyDepositLimit',
  },
};

const useResponsibleGambling = () => {
  const dispatch = useDispatch();
  const [limitPeriod, setLimitPeriod] = useState('day');
  const [limitType, setLimitType] = useState('loss');
  const [isPasswordModalOpen, setPasswordModalOpen] = useState(false);
  const [isSelfExclusionModalOpen, setSelfExclusionModalOpen] = useState(false);
  const [selfExclusionId, setSelfExclusionId] = useState(null);

  const [formValues, setFormValues] = useState({
    limitType,
    limitAmount: '',
    limitPeriod,
  });
  const {
    gameLimit = [],
    updateLimitLoading: loading,
    selfExecutionLoading,
  } = useSelector((state) => state.casino.responsibleGambling);

  const amount = useMemo(() => {
    if (!gameLimit.length) return '';
    const key = keyMapping[limitType]?.[limitPeriod];
    return key ? gameLimit.find((item) => item.key === key) || '' : '';
  }, [limitType, limitPeriod, gameLimit]);

  useEffect(() => {
    const selfExclusionData = gameLimit.find((item) => item.key === 'selfExclusionId');
    if (selfExclusionData?.value) {
      setSelfExclusionId(selfExclusionData.value);
    }
  }, [gameLimit]);

  useEffect(() => {
    setFormValues({
      limitType,
      limitAmount: amount?.value || '',
      limitPeriod,
    });
  }, [amount, limitType, limitPeriod]);

  const initialValues = formValues;

  const handleGamblingSubmit = (values, resetForm) => {
    setFormValues(values);
    setPasswordModalOpen(true);
    resetForm();
  };
  const handleSelfExclusion = (values) => {
    setFormValues(values);
    setPasswordModalOpen(true);
    setSelfExclusionModalOpen(false);
  };

  const handleSelfExclusionSubmit = useCallback(
    (values) => {
      setPasswordModalOpen(false);
      dispatch(
        getUpdateSelfExecuionStart({
          expireIn: formValues.selfExclusionType,
          selfExclusionType: formValues.selfExclusionType,
          password: btoa(values.password),
        })
      );
    },
    [dispatch, formValues.selfExclusionType]
  );

  const handleSubmitLimit = async (values) => {
    const params = {
      limitId: amount?.id,
      value: values.limitAmount,
      password: values.password,
    };
    dispatch(getUpdateLimitStart(params));
  };

  const handlePasswordSubmit = (passwordData) => {
    setPasswordModalOpen(false);
    handleSubmitLimit({ ...formValues, password: btoa(passwordData.password) });
  };

  useEffect(() => {
    dispatch(gameLimitStart());
  }, [dispatch]);

  return {
    loading,
    initialValues,
    limitPeriodOptions,
    limitTypeOptions,
    amount,
    selfExclusionId,
    isPasswordModalOpen,
    isSelfExclusionModalOpen,
    selfExecutionLoading,
    setPasswordModalOpen,
    setLimitType,
    setLimitPeriod,
    handleSubmitLimit,
    handleGamblingSubmit,
    handlePasswordSubmit,
    setSelfExclusionModalOpen,
    handleSelfExclusionSubmit,
    handleSelfExclusion,
  };
};

export default useResponsibleGambling;
