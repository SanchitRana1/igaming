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
import DepositDetails from '../components/DepositModalContent';
import WithdrawDetails from '../components/WithdrawModalContent';
import { copyToClipboard } from '../../../helpers/helper';
import { openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const usePaymentTransactionsHooks = ({ getCoutry }) => {
  const linkTabs = [
    { label: 'Deposit', value: 1 },
    { label: 'Withdraw', value: 2 },
  ];
  const dispatch = useDispatch();
  const {
    allCurrenyTypesLoading,
    allCurrencyTypes,
    payAddress,
    isDepositLoading,
    convertedAmount,
    convertAmountLoading,
    selectedCurrency,
  } = useSelector((state) => state.transaction);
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
    if (values?.currencyCode && values?.amount) {
      dispatch(depositStart(values));
    }
  };
  const handleCheckDeposit = (values) => {
    if (payAddress) {
      handleDeposit(values);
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
  };
};

export default usePaymentTransactionsHooks;
