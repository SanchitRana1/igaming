import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllCurrencyStart,
  depositStart,
  convetActualAmountStart,
  validateAddressStart,
} from '@reduxSaga/transactions/transactions.redux';
import { setForgotPasswordData, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import DepositDetails from '../components/TransactionsModal/DepositModalContent';
import WithdrawDetails from '../components/TransactionsModal/WithdrawModalContent';

const usePaymentTransactionsHooks = ({ getCoutry = false }) => {
  const dispatch = useDispatch();
  const { basicFormData } = useSelector((state) => state.auth);
  const {
    allCurrenyTypesLoading,
    allCurrencyTypes,
    invoiceUrl,
    isDepositLoading,
    convertedAmount,
    convertAmountLoading,
  } = useSelector((state) => state.transaction);

  const currencyOptions = allCurrencyTypes?.map((item) => ({ label: item?.name, value: item?.code })) || [];
  // Create Different state for withdraw or use Formik
  const [selectedValue, setSelectedValue] = useState('');

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };
  useEffect(() => {
    if (getCoutry) dispatch(fetchAllCurrencyStart());
  }, [dispatch, getCoutry]);

  const getActualAmount = ({ values }) => {
    dispatch(convetActualAmountStart({ ...values, defaultCurrency: 'USD', extraCharge: true }));
  };

  useEffect(() => {
    if (invoiceUrl) {
      window.location.href = invoiceUrl;
    }
  }, [invoiceUrl]);

  const handleWithdrawSubmit = (values) => {
    dispatch(
      validateAddressStart({
        data: { ...values, actualAmount: convertedAmount },
        dispatch,
      })
    );
    dispatch(setOpenAuthPopup(false));
    dispatch(setForgotPasswordData(null));
  };

  useEffect(
    () => basicFormData?.selectedCurrency && setSelectedValue(basicFormData?.selectedCurrency),
    [basicFormData]
  );
  const handleDeposit = () => {
    dispatch(depositStart({ amount: Number(selectedValue) }));
  };

  const linkTabs = [
    { label: 'Deposit', href: '/deposit' },
    { label: 'Withdraw', href: '/withdraw' },
  ];

  // eslint-disable-next-line react/react-in-jsx-scope
  const linkTabPanels = [{ content: <DepositDetails /> }, { content: <WithdrawDetails /> }];

  return {
    currencyOptions,
    selectedValue,
    handleSelectChange,
    allCurrenyTypesLoading,
    handleDeposit,
    isDepositLoading,
    getActualAmount,
    convertAmountLoading,
    convertedAmount,
    handleWithdrawSubmit,
    linkTabs,
    linkTabPanels,
  };
};

export default usePaymentTransactionsHooks;
