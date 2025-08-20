import { useEffect, useState, useCallback, useRef } from 'react';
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

const usePaymentTransactionsHooks = ({ handleClose, currentRef }) => {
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
    { value: 0, label: 'Deposit' },
    { value: 1, label: 'Withdraw' },
    { value: 2, label: 'Buy Crypto' },
  ];

  const linkTabPanels = [
    { value: 0, content: <DepositCrypto handleClose={handleClose} /> },
    { value: 1, content: <Withdraw handleClose={handleClose} /> },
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
    if (!isLoggedIn || !userData?.isProfileComplete) {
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
      dispatch(depositStart({ currencyCode }));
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
    if (values?.withdrawalAmount && values?.cryptoCurrencyCode) {
      dispatch(
        getWithdrawalAmountConvetedStart({
          from_currency: option?.value || values?.networkCode || values?.cryptoCurrencyCode,
          amount: values?.withdrawalAmount,
          to_currency: 'USD',
        })
      );
      setTimeout(
        () =>
          dispatch(
            getEstimationFeesStart({
              currency: option?.value || values?.networkCode || values?.cryptoCurrencyCode,
              amount: values?.withdrawalAmount,
            })
          ),
        1000
      );
    }
  };

  const debouncedGetActualAmount = debounce((amount, currentValues) => {
    getActualAmount('', { ...currentValues, withdrawalAmount: amount });
  }, 500);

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

      dispatch(getTransactionLimitStart({ currencyCode: ethNetwork.value, type }));
      if (type === 'deposit') {
        dispatch(depositStart({ currencyCode: ethNetwork.value }));
      }

      const withdrawAmount = Number(ethNetwork?.[0]?.totalAmount || 0);
      if (type === 'withdraw' && withdrawAmount > 0) {
        dispatch(
          getAvailableAmountConvetedStart({
            from_currency: ethNetwork?.[0]?.value || currency,
            amount: withdrawAmount,
            to_currency: 'USD',
          })
        );
      }
      onceFlags.current[onceFlag] = true;
    },
    [allCurrencyTypes, currentRef, dispatch, getNetworkOptionsByCurrencyCode]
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
  }, [currentRef]);

  const handleWithdrawCurrency = async (currencyCode, setFieldValue, values) => {
    if (currencyCode === selectedCurrency) return;
    dispatch(resetDeposit());
    const filteredWallets = userWallets?.filter((wallet) => wallet?.Currency?.code === currencyCode);

    const filteredNetworks = getNetworkOptionsByCurrencyCode(currencyCode);
    setWithdrawNetworkOptions(filteredNetworks);
    dispatch(
      getTransactionLimitStart({ currencyCode: filteredNetworks?.[0]?.value || currencyCode, type: 'withdraw' })
    );
    await setFieldValue('networkCode', filteredNetworks?.[0]?.value || '');
    await setFieldValue('currencyCode', currencyCode, false);
    dispatch(setSelectedCurrencyStart(currencyCode));
    const walletAmount = Number(filteredWallets?.[0]?.totalAmount || 0);
    if (walletAmount > 0) {
      dispatch(
        getAvailableAmountConvetedStart({
          from_currency: filteredNetworks?.[0]?.value || currencyCode,
          amount: walletAmount,
          to_currency: 'USD',
        })
      );
    }
    if (values?.withdrawalAmount > 0 && currencyCode) {
      dispatch(
        getEstimationFeesStart({
          currency: filteredNetworks?.[0]?.value || currencyCode,
          amount: values?.withdrawalAmount,
        })
      );
    }
  };

  const handleCurrency = async (currencyCode, values, setFieldValue) => {
    if (currencyCode === selectedCurrency) return;

    const filteredNetworks = getNetworkOptionsByCurrencyCode(currencyCode);
    setNetworkOptions(filteredNetworks);
    dispatch(getTransactionLimitStart({ currencyCode: filteredNetworks?.[0]?.value || currencyCode, type: 'deposit' }));

    await setFieldValue('networkCode', filteredNetworks?.[0]?.value || '', false);
    await setFieldValue('currencyCode', currencyCode, false);

    dispatch(setSelectedCurrencyStart(currencyCode));
    dispatch(depositStart({ currencyCode: filteredNetworks?.[0]?.value || currencyCode }));
  };

  const handleNetworkCurrency = (currentCode, values, setFieldValue) => {
    if (!currentCode || currentCode === values?.networkCode) return;
    setFieldValue('networkCode', currentCode);
    dispatch(depositStart({ currencyCode: currentCode }));
    dispatch(getTransactionLimitStart({ currencyCode: currentCode, type: 'deposit' }));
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
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    dispatch(depositTipStart(values));
    handleClose();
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
  };
};

export default usePaymentTransactionsHooks;
