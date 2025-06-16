import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import {
  fetchAllCurrencyStart,
  depositStart,
  convetActualAmountStart,
  validateAddressStart,
  resetDeposit,
  setSelectedCurrencyStart,
} from '@reduxSaga/transactions/transactions.redux';

import { setForgotPasswordData } from '@reduxSaga/auth/auth.redux';
import { openErrorToaster, openSuccessToaster } from '@network/interceptors/handlers/toaster.helpers';
import { copyToClipboard } from '@helpers/helper';

import BuyCrypto from '../components/sub-components/BuyCrypto';
import Withdraw from '../components/sub-components/Withdraw';
import DepositCrypto from '../components/sub-components/DepositCrypto';

const usePaymentTransactionsHooks = ({ getCoutry }) => {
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
  } = useSelector((state) => state.transaction);

  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { userWallets } = useSelector((state) => state.user);

  const [activeTab, setActiveTab] = useState(0);
  const [showCurrencyModal, setShowCurrencyModal] = useState(true);
  const [withdrawCurrency, setWithdrawCurrency] = useState('');
  const [networkOptions, setNetworkOptions] = useState([]);

  const currencyOptions =
    allCurrencyTypes?.map((item) => ({
      label: item?.name,
      value: item?.code,
      icon: item?.symbol,
    })) || [];

  useEffect(() => {
    if (currencyOptions.length && !withdrawCurrency) {
      setWithdrawCurrency(currencyOptions[0].value);
    }
  }, [currencyOptions]);

  useEffect(() => {
    if (getCoutry) {
      dispatch(fetchAllCurrencyStart());
    }
  }, [dispatch, getCoutry]);

  const linkTabs = [
    { value: 0, label: 'Deposit' },
    { value: 1, label: 'Withdraw' },
    { value: 2, label: 'Buy Crypto' },
  ];

  const linkTabPanels = [
    { value: 0, content: <DepositCrypto /> },
    { value: 1, content: <Withdraw /> },
    { value: 2, content: <BuyCrypto /> },
  ];

  const handleDeposit = (values) => {
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    if (values?.currencyCode && values?.networkCode) {
      dispatch(depositStart(values));
    }
  };

  const handleCheckDeposit = (values) => {
    if (payAddress) {
      handleDeposit(values);
    }
  };

  const handleWithdrawSubmit = (values) => {
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }

    dispatch(
      validateAddressStart({
        data: { ...values, actualAmount: convertedAmount },
        dispatch,
      })
    );

    dispatch(setForgotPasswordData(null));
  };

  const getActualAmount = ({ values }) => {
    if (values?.withdrawalAmount && values?.cryptoCurrencyCode) {
      dispatch(convetActualAmountStart({ ...values, extraCharge: true }));
    }
  };

  const getNetworkOptionsByCurrencyCode = (currencyCode) => {
    const selected = allCurrencyTypes?.find((c) => c.code === currencyCode);
    if (!selected) return [];

    if (selected.CurrencyNetworks?.length > 0) {
      return selected.CurrencyNetworks.map((n) => ({
        label: n.name,
        value: n.code,
        icon: n.symbol,
      }));
    }

    return [
      {
        label: selected.name,
        value: selected.code,
        icon: selected.symbol,
      },
    ];
  };

  const handleCurrency = (currencyCode, setFieldValue) => {
    if (currencyCode === selectedCurrency) return;

    // if (currencyCode !== selectedCurrency && payAddress) {
    //   dispatch(depositStart({ currencyCode }));
    // }

    const filteredNetworks = getNetworkOptionsByCurrencyCode(currencyCode);
    setNetworkOptions(filteredNetworks);
    setFieldValue('networkCode', filteredNetworks?.[0]?.value);
    dispatch(setSelectedCurrencyStart(currencyCode));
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

  useEffect(() => {
    if (activeTab === 1) {
      dispatch(resetDeposit());
    }
  }, [activeTab, dispatch]);

  return {
    isLoggedIn,
    userData,
    allCurrenyTypesLoading,
    payAddress,
    isDepositLoading,
    convertedAmount,
    convertAmountLoading,
    selectedCurrency,

    currencyOptions,
    networkOptions,
    activeTab,
    linkTabs,
    linkTabPanels,
    showCurrencyModal,
    withdrawCurrency,

    setShowCurrencyModal,
    setWithdrawCurrency,

    handleCurrency,
    handleDeposit,
    handleCheckDeposit,
    handleWithdrawSubmit,
    getActualAmount,
    handleCopyCode,
    handleTabChange,
    NumberFieldValidation,
    userWallets,
  };
};

export default usePaymentTransactionsHooks;
