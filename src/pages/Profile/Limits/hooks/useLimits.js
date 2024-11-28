/* eslint-disable no-undef */
/* eslint-disable no-shadow */
/* eslint-disable no-nested-ternary */
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { currencyCodeList } from 'constants/currencyCodeList';
import { getUserInfoStart } from '../../../../redux-saga/redux/user/index';
import { getGamblimingLimitStart } from '../../../../redux-saga/redux/userProfile/index';

const useLimit = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { languageData } = useSelector((state) => state.language);
  const { user, loading: userDetailsLoading } = useSelector(
    (state) => state.user
  );
  const [selectedLimitToSave, setSelectedLimitToSave] = useState({
    limitId: '',
    value: '',
  });

  const userDetails = user?.user;
  const currencies = useSelector((state) => state.gameSetting.allCurrencies);
  const { limitLoading } = useSelector((state) => state.sportbook.userProfile)

  const userCurrencySymbol =
    currencyCodeList[
    currencies?.find((currency) => currency.isDefault)?.code || 'USD'
    ];

  const isPasswordCorrect = false;
  const loading = false;

  const [showModal, setShowModal] = useState({
    wagerLimit: false,
    lossLimit: false,
    depositLimit: false,
    takeABreak: false,
    sessionLimit: false,
    selfExclusion: false,
  });
  const [toggleViewPassword, setToggleViewPassword] = useState(false);
  const [password, setPassword] = useState('');

  const [showInput, setShowInput] = useState({
    wagerInput: false,
    lossInput: false,
    depositInput: false,
  });
  const [showCheckbox, setShowCheckbox] = useState({
    wagerCheckbox: false,
    lossCheckbox: false,
    depositCheckbox: false,
  });

  useEffect(() => {
    dispatch(getGamblimingLimitStart());
  }, []);

  useEffect(() => {
    if (isPasswordCorrect) {
      setShowModal({
        ...showModal,
        wagerLimit: false,
        lossLimit: false,
        depositLimit: false,
        takeABreak: false,
        sessionLimit: false,
        selfExclusion: false,
      });
      setPassword('');
    }
  }, [isPasswordCorrect]);

  useEffect(() => {
    if (limitLoading) {
      dispatch(getGamblimingLimitStart());
      dispatch(getUserInfoStart())
    }
  }, [limitLoading]);

  useEffect(() => {
    setShowInput(() => ({
      wagerInput: false,
      lossInput: false,
      depositInput: false,
    }));

    setShowCheckbox(() => ({
      wagerCheckbox: false,
      lossCheckbox: false,
      depositCheckbox: false,
    }));
  }, [userDetails?.userLimit?.updatedAt]);

  const keyToString = (key) => {
    if (key.includes('daily')) {
      return 'dailyLimit';
    }
    if (key.includes('weekly')) {
      return 'weeklyLimit';
    }
    if (key.includes('monthly')) {
      return 'monthlyLimit';
    }
    if (key.includes('session')) {
      return 'sessionLimit';
    }
    return '';
  };

  const handleWagerLimitSubmit = ({ limitId, key, value }) => {
    setShowModal({
      ...showModal,
      wagerLimit: true,
      lossLimit: false,
      depositLimit: false,
      takeABreak: false,
      sessionLimit: false,
      selfExclusion: false,
    });
    setSelectedLimitToSave({
      modalHeader: `${t('wager')} ${t('limit')}`,
      limitId,
      value,
      showFooter: true,
      info: value ? t('limitSet24Hrs') : t('limitRemoved'),
      changedValues: `${t(keyToString(key))}: ${userCurrencySymbol} ${value || 0
        }`,
    });
  };

  const handleLossLimitSubmit = ({ limitId, key, value }) => {
    setShowModal({
      ...showModal,
      wagerLimit: false,
      lossLimit: true,
      depositLimit: false,
      takeABreak: false,
      sessionLimit: false,
      selfExclusion: false,
    });
    setSelectedLimitToSave({
      modalHeader: `${t('loss')} ${t('limit')}`,
      limitId,
      value,
      showFooter: true,
      changedValues: `${t(keyToString(key))}: ${userCurrencySymbol} ${value || 0
        }`,
    });
  };

  const handleDepositLimitSubmit = ({ limitId, key, value }) => {
    setShowModal({
      ...showModal,
      wagerLimit: false,
      lossLimit: false,
      depositLimit: true,
      takeABreak: false,
      sessionLimit: false,
      selfExclusion: false,
    });
    setSelectedLimitToSave({
      modalHeader: `${t('deposit')} ${t('limit')}`,
      limitId,
      value,
      showFooter: true,
      changedValues: `${t(keyToString(key))}: ${userCurrencySymbol} ${value || 0
        }`,
    });
  };


  const handleSessionLimit = ({ limitId, value, key }) => {
    setShowModal({
      ...showModal,
      wagerLimit: false,
      lossLimit: false,
      depositLimit: false,
      takeABreak: false,
      sessionLimit: true,
      selfExclusion: false,
    });
    setSelectedLimitToSave({
      modalHeader: `${t('session')} ${t('limit')}`,
      limitId,
      value: `${value} ${t('hours')} ${t('daily')}`,
      info: t('sessionLimitInfo'),
      showFooter: true,
      changedValues: `${t(keyToString(key))}: ${value || 0} ${t('hours')}`,
    });
  };

  const calculateDuration = (formValues) => {
    if (formValues.timePeriod === -1) {
      return 'permanent';
    }
    return formValues.timePeriod;
  };

  const handleSelfExclusion = (formValues) => {
    setShowModal({
      ...showModal,
      wagerLimit: false,
      lossLimit: false,
      depositLimit: false,
      takeABreak: false,
      sessionLimit: false,
      selfExclusion: true,
    });
    setSelectedLimitToSave({
      modalHeader: `${t('selfExclusion')}`,
      value: calculateDuration(formValues),
      info: t('selfExclusionInfo'),
      showFooter: true,
    });
  };

  const fetchLatestChanges = () => {
    dispatch(getUserInfoStart())
  }

  return {
    loading,
    showModal,
    userDetails,
    toggleViewPassword,
    password,
    isPasswordCorrect,
    showInput,
    showCheckbox,
    userDetailsLoading,
    languageData,
    setShowInput,
    fetchLatestChanges,
    setShowCheckbox,
    setPassword,
    setToggleViewPassword,
    dispatch,
    setShowModal,
    selectedLimitToSave,
    handleWagerLimitSubmit,
    handleLossLimitSubmit,
    handleSelfExclusion,
    handleSessionLimit,
    handleDepositLimitSubmit,
    userCurrencySymbol,
  };
};

export default useLimit;
