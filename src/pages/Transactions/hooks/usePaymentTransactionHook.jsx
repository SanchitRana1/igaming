import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// import { setBasicFormData } from '@reduxSaga/transactions/transactions.redux';
import { fetchAllCurrencyStart, depositStart } from '../../../redux-saga/transactions/transactions.redux';

const usePaymentTransactionsHooks = () => {
  const dispatch = useDispatch();
  const { basicFormData } = useSelector((state) => state.auth);
  const { allCurrenyTypesLoading, allCurrencyTypes, invoiceUrl, isDepositLoading } = useSelector(
    (state) => state.transaction
  );

  const currencyOptions = allCurrencyTypes?.data?.map((item) => ({ label: item?.name, value: item?.id })) || [];
  // Create Different state for withdraw or use Formik
  const [selectedValue, setSelectedValue] = useState('');

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };
  useEffect(() => {
    dispatch(fetchAllCurrencyStart());
  }, [dispatch]);

  useEffect(() => {
    if (invoiceUrl) {
      window.location.href = invoiceUrl;
    }
  }, [invoiceUrl]);

  // const handleBasicFormData = () => {
  //   const payload = {
  //     ...basicFormData,
  //     selectedCurrency: selectedValue,
  //   };
  //   dispatch(setBasicFormData(payload));
  // };

  useEffect(
    () => basicFormData?.selectedCurrency && setSelectedValue(basicFormData?.selectedCurrency),
    [basicFormData]
  );
  const handleDeposit = () => {
    dispatch(depositStart({ amount: Number(selectedValue) }));
  };

  return {
    currencyOptions,
    selectedValue,
    handleSelectChange,
    allCurrenyTypesLoading,
    // handleBasicFormData,
    handleDeposit,
    isDepositLoading,
  };
};

export default usePaymentTransactionsHooks;
