import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box,
  // Typography
} from '@mui/material';
import { debounce } from 'lodash';
import {
  fetchAllCurrencyStart,
  depositStart,
  validateAddressStart,
  resetDeposit,
  setSelectedCurrencyStart,
  getTransactionLimitStart,
  depositTipStart,
  getEstimationFeesStart,
  getAvailableAmountConvetedStart,
  getWithdrawalAmountConvetedStart,
} from '@reduxSaga/transactions/transactions.redux';

import { setForgotPasswordData } from '@reduxSaga/auth/auth.redux';
import { openErrorToaster, openSuccessToaster } from '@network/interceptors/handlers/toaster.helpers';
import { copyToClipboard } from '@helpers/helper';

// import BuyCrypto from '../components/sub-components/BuyCrypto';
import Withdraw from '../components/sub-components/Withdraw';
import DepositCrypto from '../components/sub-components/DepositCrypto';

import comingSoon from '../../../../../public/assets/images/stock-images/coming-soon.webp';
import TabDisabled from '../components/TabDisabled';

const usePaymentTransactionsHooks = ({ handleClose, currentRef, restrictions, claimingWelcomeBonus }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const {
    allCurrenyTypesLoading,
    allCurrencyTypes,
    payAddress,
    isDepositLoading,
    convertedAmount,
    convertAmountLoading,
    selectedCurrency,
    transactionLimit,
    isDepositTipLoading,
    estimationFees,
    isEstimationFeesLoading,
    isAvailableAmountConvetedLoading,
    availableAmountConveted,
    WithdrawalAmountConveted,
    isWithdrawalAmountConvetedLoading,
    withdrawRequestLoading,
    validateAddressLoading,
  } = useSelector((state) => state.transaction);

  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { userWallets } = useSelector((state) => state.user);

  const [activeTab, setActiveTab] = useState(0);
  const [showCurrencyModal, setShowCurrencyModal] = useState(true);
  const [depositCurrency, setDepositCurrency] = useState('SOL');
  const [withdrawCurrency, setWithdrawCurrency] = useState('SOL');
  const [withdrawNetworkCurrency, setNetworkWithdrawCurrency] = useState('');

  const [networkOptions, setNetworkOptions] = useState([]);
  const [withdrawNetworkOptions, setWithdrawNetworkOptions] = useState([]);
  const { isTransactionLimitLoading } = useSelector((state) => state?.transaction);
  const onceFlags = useRef({
    deposit: false,
    withdraw: false,
  });
  const lastProcessedCurrency = useRef({
    deposit: null,
    withdraw: null,
  });
  const depositBonusRef = useRef({
    bonusType: '',
    code: '',
  });

  const setDepositBonusSelection = useCallback((bonusType, code) => {
    depositBonusRef.current = {
      bonusType: bonusType || '',
      code: code || '',
    };
  }, []);

  const currencyOptions =
    allCurrencyTypes
      ?.filter(({ type }) => type !== 'fiat')
      .map(({ code, symbol }) => ({
        label: code,
        value: code,
        icon: symbol,
      })) || [];
  const tipCurrencyOptions =
    allCurrencyTypes.map(({ code, symbol }) => ({
      label: code,
      value: code,
      icon: symbol,
    })) || [];

  useEffect(() => {
    if (!allCurrencyTypes?.length) {
      dispatch(fetchAllCurrencyStart());
    }
  }, [dispatch, allCurrencyTypes]);

  useEffect(() => {
    dispatch(resetDeposit());
  }, [activeTab, dispatch]);

  const linkTabs = [
    { value: 0, label: t('deposit') },
    { value: 1, label: t('withdraw') },
    { value: 2, label: t('buyCrypto') },
  ];

  const linkTabPanels = [
    {
      value: 0,
      content: restrictions?.deposit ? (
        <TabDisabled />
      ) : (
        <DepositCrypto handleClose={handleClose} claimingWelcomeBonus={claimingWelcomeBonus} />
      ),
    },
    { value: 1, content: restrictions?.withdraw ? <TabDisabled /> : <Withdraw handleClose={handleClose} /> },
    // { value: 2, content: <BuyCrypto handleClose={handleClose} /> },
    // To be completed
    {
      value: 2,
      content: (
        <Box display="flex" alignItems="center" justifyContent="center">
          <img src={comingSoon} alt="coming-soon" />
        </Box>
      ),
    },
  ];

  const ensureProfileComplete = () => {
    if ((!isLoggedIn || !userData?.isProfileComplete) && WithdrawalAmountConveted?.estimated_amount > 10000) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return false;
    }
    return true;
  };

  const handleDeposit = (values) => {
    // if (!ensureProfileComplete()) return;

    const currencyCode = values?.networkCode || values?.currencyCode;
    if (currencyCode) {
      const { bonusType, code } = depositBonusRef.current || {};
      dispatch(
        depositStart({
          mainCurrency: values?.currencyCode,
          currencyCode,
          bonusType: bonusType || '',
          code: code || '',
        })
      );
    }
  };

  const handleCheckDeposit = (values) => {
    if (payAddress) {
      handleDeposit(values);
    }
  };

  const handleWithdrawSubmit = (values) => {
    if (!ensureProfileComplete()) return;
    const params = {
      primaryCurrencyCode: values?.currencyCode || withdrawCurrency,
      cryptoCurrencyCode: values?.networkCode || withdrawCurrency,
      withdrawalAddress: values?.withdrawalAddress || '',
      withdrawalAmount: values?.withdrawalAmount || '',
      mainCurrency: values?.currencyCode || withdrawCurrency,
    };
    dispatch(
      validateAddressStart({
        data: { ...params, actualAmount: values?.withdrawalAmount },
        dispatch,
        handleClose,
      })
    );
    dispatch(setForgotPasswordData(null));
  };

  const getActualAmount = (option, values) => {
    const numericAmount = Number(values?.withdrawalAmount);
    if (values?.withdrawalAmount && values?.cryptoCurrencyCode && numericAmount > 0) {
      dispatch(
        getWithdrawalAmountConvetedStart({
          from_currency: option?.value || values?.networkCode || values?.cryptoCurrencyCode,
          amount: values?.withdrawalAmount,
          to_currency: 'USD',
          mainCurrency: values?.cryptoCurrencyCode,
        })
      );
      setTimeout(
        () =>
          dispatch(
            getEstimationFeesStart({
              currency: option?.value || values?.networkCode || values?.cryptoCurrencyCode,
              amount: values?.withdrawalAmount,
              mainCurrency: values?.cryptoCurrencyCode,
            })
          ),
        300
      );
    }
  };

  const debouncedGetActualAmount = useMemo(
    () =>
      debounce((amount, currentValues) => {
        const numericAmount = Number(amount);
        if (currentValues?.cryptoCurrencyCode && amount && numericAmount > 0) {
          dispatch(
            getWithdrawalAmountConvetedStart({
              from_currency: currentValues?.networkCode || currentValues?.cryptoCurrencyCode,
              amount,
              to_currency: 'USD',
              mainCurrency: currentValues?.cryptoCurrencyCode,
            })
          );
          setTimeout(
            () =>
              dispatch(
                getEstimationFeesStart({
                  currency: currentValues?.networkCode || currentValues?.cryptoCurrencyCode,
                  amount,
                  mainCurrency: currentValues?.cryptoCurrencyCode,
                })
              ),
            300
          );
        }
      }, 500),
    [dispatch]
  );

  const getNetworkOptionsByCurrencyCode = useCallback(
    (currencyCode) => {
      const selected = allCurrencyTypes?.find((c) => c.code === currencyCode);
      return (
        selected?.CurrencyNetworks?.map(({ name, code, symbol }) => ({
          label: name,
          value: code,
          icon: symbol,
        })) || []
      );
    },
    [allCurrencyTypes]
  );

  // fetching initial values for Deposit and withdraw
  const handleTransactionInit = useCallback(
    ({ currency, type, setOptions, onceFlag }) => {
      if (currency !== 'SOL' || !allCurrencyTypes?.length || currentRef !== type || onceFlags.current[onceFlag]) return;

      const networks = getNetworkOptionsByCurrencyCode(currency);
      const ethNetwork = networks.find((item) => item.label.toLowerCase().includes('ethereum'));

      if (!networks || !ethNetwork?.value) return;

      setOptions(networks);
      dispatch(setSelectedCurrencyStart(currency));

      dispatch(getTransactionLimitStart({ currencyCode: ethNetwork.value, type }));

      if (type === 'withdraw') {
        const filteredWallets = userWallets?.filter((wallet) => wallet?.Currency?.code === currency);
        const walletAmount = Number(filteredWallets?.[0]?.totalAmount || 0);
        if (walletAmount > 0) {
          setTimeout(() => {
            dispatch(
              getAvailableAmountConvetedStart({
                from_currency: ethNetwork?.value || currency,
                amount: walletAmount,
                to_currency: 'USD',
                mainCurrency: currency,
              })
            );
          }, 1000);
        }
      }
      onceFlags.current[onceFlag] = true;
    },
    [allCurrencyTypes, currentRef, dispatch, getNetworkOptionsByCurrencyCode, userWallets]
  );

  useEffect(() => {
    if (currentRef === 'withdraw') {
      handleTransactionInit({
        currency: withdrawCurrency,
        type: 'withdraw',
        setOptions: setWithdrawNetworkOptions,
        onceFlag: 'withdraw',
      });
    }
    if (currentRef === 'deposit') {
      handleTransactionInit({
        currency: depositCurrency,
        type: 'deposit',
        setOptions: setNetworkOptions,
        onceFlag: 'deposit',
      });
    }
  }, [depositCurrency, withdrawCurrency, allCurrencyTypes, currentRef, handleTransactionInit]);

  useEffect(() => {
    const otherFlag = currentRef === 'deposit' ? 'withdraw' : 'deposit';
    onceFlags.current[otherFlag] = false;

    if (currentRef) {
      onceFlags.current[currentRef] = false;
    }
    lastProcessedCurrency.current = {
      deposit: null,
      withdraw: null,
    };
  }, [currentRef]);

  const handleWithdrawCurrency = async (currencyCode, setFieldValue, values) => {
    const cacheKey = `${currencyCode}-withdraw`;
    if (
      currencyCode === selectedCurrency &&
      availableAmountConveted &&
      transactionLimit &&
      lastProcessedCurrency.current.withdraw === cacheKey
    )
      return;

    dispatch(resetDeposit());
    const filteredWallets = userWallets?.filter((wallet) => wallet?.Currency?.code === currencyCode);

    const filteredNetworks = getNetworkOptionsByCurrencyCode(currencyCode);
    setWithdrawNetworkOptions(filteredNetworks);
    await setFieldValue('networkCode', filteredNetworks?.[0]?.value || '');
    await setFieldValue('currencyCode', currencyCode, false);
    dispatch(setSelectedCurrencyStart(currencyCode));

    dispatch(
      getTransactionLimitStart({
        currencyCode: filteredNetworks?.[0]?.value || currencyCode,
        type: 'withdraw',
        mainCurrency: currencyCode,
      })
    );

    const walletAmount = Number(filteredWallets?.[0]?.totalAmount || 0);
    if (walletAmount > 0) {
      setTimeout(() => {
        dispatch(
          getAvailableAmountConvetedStart({
            from_currency: filteredNetworks?.[0]?.value || currencyCode,
            amount: walletAmount,
            to_currency: 'USD',
            mainCurrency: currencyCode,
          })
        );
      }, 1000);
    }
    const numericWithdrawAmount = Number(values?.withdrawalAmount);
    if (numericWithdrawAmount > 0 && currencyCode) {
      dispatch(
        getEstimationFeesStart({
          currency: filteredNetworks?.[0]?.value || currencyCode,
          amount: values?.withdrawalAmount,
          mainCurrency: currencyCode,
        })
      );
    }
    lastProcessedCurrency.current.withdraw = cacheKey;
  };

  const handleCurrency = async (currencyCode, values, setFieldValue, options = {}) => {
    const { skipGenerate = false } = options;
    const cacheKey = `${currencyCode}-deposit`;
    if (
      currencyCode === selectedCurrency &&
      payAddress &&
      transactionLimit &&
      lastProcessedCurrency.current.deposit === cacheKey
    )
      return;

    const filteredNetworks = getNetworkOptionsByCurrencyCode(currencyCode);
    setNetworkOptions(filteredNetworks);

    const preferredNetwork =
      filteredNetworks?.find((n) => n.value === values?.networkCode) ||
      filteredNetworks?.find((n) => n.label?.toLowerCase().includes('sol')) ||
      filteredNetworks?.[0] ||
      null;
    await setFieldValue('networkCode', preferredNetwork?.value || '', false);
    await setFieldValue('currencyCode', currencyCode, false);

    dispatch(setSelectedCurrencyStart(currencyCode));

    dispatch(
      getTransactionLimitStart({
        currencyCode: preferredNetwork?.value || currencyCode,
        type: 'deposit',
        mainCurrency: currencyCode,
      })
    );
    if (!skipGenerate) {
      const { bonusType, code } = depositBonusRef.current || {};
      dispatch(
        depositStart({
          mainCurrency: currencyCode,
          currencyCode: preferredNetwork?.value || currencyCode,
          bonusType: bonusType || '',
          code: code || '',
        })
      );
    }

    lastProcessedCurrency.current.deposit = cacheKey;
  };

  const handleNetworkCurrency = (currentCode, values, setFieldValue) => {
    if (!currentCode || currentCode === values?.networkCode) return;
    setFieldValue('networkCode', currentCode);
    const { bonusType, code } = depositBonusRef.current || {};
    dispatch(
      depositStart({
        mainCurrency: values?.currencyCode,
        currencyCode: currentCode,
        bonusType: bonusType || '',
        code: code || '',
      })
    );
    dispatch(
      getTransactionLimitStart({ currencyCode: currentCode, type: 'deposit', mainCurrency: values?.currencyCode })
    );
  };

  const generateDepositAddress = (payload) => {
    if (!payload?.currencyCode || !payload?.mainCurrency) return;
    const { bonusType, code } = depositBonusRef.current || {};
    dispatch(
      depositStart({
        ...payload,
        bonusType: payload?.bonusType ?? bonusType,
        code: payload?.code ?? code,
      })
    );
  };

  const NumberFieldValidation = (event) => {
    const { value } = event.target;
    if (value.length >= 16 && event.key !== 'Backspace') {
      event.preventDefault();
    }
  };

  const handleCopyCode = (text) => {
    if (copyToClipboard(text)) {
      openSuccessToaster({ message: t('addressCopied') });
    }
  };

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
  };

  const handleSendTip = (values) => {
    if ((!isLoggedIn || !userData?.isProfileComplete) && WithdrawalAmountConveted?.estimated_amount > 10000) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    dispatch(depositTipStart(values));
    // handleClose();
  };

  const handleTipCurrency = async (currencyCode, setFieldValue) => {
    if (currencyCode === selectedCurrency) return;
    // dispatch(getTransactionLimitStart({ currencyCode: currencyCode }));
    await setFieldValue('currencyCode', currencyCode, false);
    dispatch(setSelectedCurrencyStart(currencyCode));
  };

  return {
    isLoggedIn,
    userData,
    allCurrenyTypesLoading,
    payAddress,
    isDepositLoading,
    isDepositTipLoading,
    convertedAmount,
    convertAmountLoading,
    selectedCurrency,
    transactionLimit,
    currencyOptions,
    networkOptions,
    activeTab,
    linkTabs,
    linkTabPanels,
    showCurrencyModal,
    depositCurrency,
    withdrawCurrency,
    tipCurrencyOptions,
    estimationFees,
    isEstimationFeesLoading,

    setDepositCurrency,
    setShowCurrencyModal,
    setWithdrawCurrency,
    handleWithdrawCurrency,
    handleCurrency,
    handleDeposit,
    handleCheckDeposit,
    handleWithdrawSubmit,
    getActualAmount,
    handleCopyCode,
    handleTabChange,
    NumberFieldValidation,
    handleNetworkCurrency,
    userWallets,
    handleSendTip,
    handleTipCurrency,
    isTransactionLimitLoading,
    isAvailableAmountConvetedLoading,
    availableAmountConveted,
    setNetworkWithdrawCurrency,
    withdrawNetworkCurrency,
    debouncedGetActualAmount,
    dispatch,
    WithdrawalAmountConveted,
    isWithdrawalAmountConvetedLoading,
    withdrawNetworkOptions,
    withdrawRequestLoading,
    validateAddressLoading,
    generateDepositAddress,
    setDepositBonusSelection,
  };
};

export default usePaymentTransactionsHooks;
