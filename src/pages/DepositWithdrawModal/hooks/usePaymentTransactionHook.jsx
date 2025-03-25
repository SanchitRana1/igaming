import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllCurrencyStart,
  depositStart,
  convetActualAmountStart,
  validateAddressStart,
  resetDeposit,
  setSelectedCurrencyStart,
} from '@reduxSaga/transactions/transactions.redux';
import { useTranslation } from 'react-i18next';
import { setForgotPasswordData } from '@reduxSaga/auth/auth.redux';
import { useNavigate } from 'react-router-dom';
import DepositDetails from '../components/DepositModalContent';
import WithdrawDetails from '../components/WithdrawModalContent';
import { copyToClipboard } from '../../../helpers/helper';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const usePaymentTransactionsHooks = ({ getCoutry }) => {
  const linkTabs = [
    { label: 'Deposit', value: 1 },
    { label: 'Withdraw', value: 2 },
  ];
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
  const { t } = useTranslation();
  const currencyOptions =
    allCurrencyTypes?.map((item) => ({ label: item?.name, value: item?.code, icon: item?.symbol })) || [];
  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const [showCurrencyModal, setShowCurrencyModal] = useState(true);

  useEffect(() => {
    if (getCoutry) dispatch(fetchAllCurrencyStart());
  }, [dispatch]);

  const getActualAmount = ({ values }) => {
    if (values?.withdrawalAmount && values?.cryptoCurrencyCode) {
      dispatch(convetActualAmountStart({ ...values, extraCharge: true }));
    }
  };

  const handleWithdrawSubmit = (values) => {
    if (isLoggedIn && !userData?.isProfileComplete) {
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
  const handleCurrency = (values) => {
    dispatch(setSelectedCurrencyStart(values));
    setShowCurrencyModal(false);
  };
  const handleDeposit = (values) => {
    if (isLoggedIn && !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    if (values?.currencyCode && values?.amount) {
      dispatch(depositStart(values));
    }
  };
  const handleCheckDeposit = (values) => {
    if (payAddress) {
      handleDeposit(values);
    }
  };
  const NumberFieldValidation = (event) => {
    const { value } = event.target;

    // Prevent input beyond 20 characters
    if (value.length >= 16 && event.key !== 'Backspace') {
      event.preventDefault();
    }
  };

  const handleCopyCode = (e) => {
    const isCopySuccessfull = copyToClipboard(e);
    if (isCopySuccessfull) {
      openSuccessToaster({ message: t('adressCopied') });
    }
    return null;
  };
  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
  };

  useEffect(() => {
    if (activeTab === 1) dispatch(resetDeposit());
  }, [activeTab, dispatch]);

  const linkTabPanels = [
    { content: <DepositDetails />, value: 1 },
    { content: <WithdrawDetails />, value: 2 },
  ];

  return {
    isLoggedIn,
    userData,
    currencyOptions,
    allCurrenyTypesLoading,
    handleDeposit,
    payAddress,
    isDepositLoading,
    getActualAmount,
    convertAmountLoading,
    convertedAmount,
    handleWithdrawSubmit,
    linkTabs,
    linkTabPanels,
    handleCopyCode,
    handleCheckDeposit,
    activeTab,
    handleTabChange,
    selectedCurrency,
    showCurrencyModal,
    setShowCurrencyModal,
    handleCurrency,
    NumberFieldValidation,
  };
};

export default usePaymentTransactionsHooks;
