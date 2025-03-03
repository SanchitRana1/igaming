import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllCurrencyStart,
  depositStart,
  convetActualAmountStart,
  validateAddressStart,
} from '@reduxSaga/transactions/transactions.redux';
import { useTranslation } from 'react-i18next';
import { setForgotPasswordData } from '@reduxSaga/auth/auth.redux';
import DepositDetails from '../components/TransactionsModal/DepositModalContent';
import WithdrawDetails from '../components/TransactionsModal/WithdrawModalContent';
import { copyToClipboard } from '../../../helpers/helper';
import { openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const usePaymentTransactionsHooks = ({ getCoutry = false }) => {
  const dispatch = useDispatch();
  const {
    allCurrenyTypesLoading,
    allCurrencyTypes,
    payAddress,
    isDepositLoading,
    convertedAmount,
    convertAmountLoading,
  } = useSelector((state) => state.transaction);
  const { t } = useTranslation();

  const currencyOptions = allCurrencyTypes?.map((item) => ({ label: item?.name, value: item?.code })) || [];

  useEffect(() => {
    if (getCoutry) dispatch(fetchAllCurrencyStart());
  }, [dispatch, getCoutry]);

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

  const linkTabs = [
    { label: 'Deposit', href: '/deposit' },
    { label: 'Withdraw', href: '/withdraw' },
  ];

  // eslint-disable-next-line react/react-in-jsx-scope
  const linkTabPanels = [{ content: <DepositDetails /> }, { content: <WithdrawDetails /> }];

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
  };
};

export default usePaymentTransactionsHooks;
