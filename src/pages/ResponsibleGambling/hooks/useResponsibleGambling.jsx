import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  gameLimitStart,
  getUpdateLimitStart,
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

  const { gameLimit = [], updateLimitLoading: loading } = useSelector((state) => state.casino.responsibleGambling);

  const amount = useMemo(() => {
    if (!gameLimit.length) return '';

    const key = keyMapping[limitType]?.[limitPeriod];
    return key ? gameLimit.find((item) => item.key === key)?.value || '' : '';
  }, [limitType, limitPeriod, gameLimit]);

  const initialValues = useMemo(
    () => ({
      limitType,
      limitAmount: amount,
      limitPeriod,
    }),
    [limitType, amount, limitPeriod]
  );

  const handleSubmitLimit = async (values) => {
    dispatch(getUpdateLimitStart(values));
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
    setLimitType,
    setLimitPeriod,
    handleSubmitLimit,
  };
};

export default useResponsibleGambling;
