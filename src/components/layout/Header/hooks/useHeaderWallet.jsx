import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { setModalContent, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import { fetchAllCurrencyStart } from '@reduxSaga/transactions/transactions.redux';
import { setSelectedCurrency } from '../../../../redux-saga/profile/profile.redux';

const useWalletHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { modalContent, openAuthPopUp } = useSelector((state) => state.auth);
  const { userData, selectedCurrency } = useSelector((state) => state.profile);
  const { allCurrenyTypesLoading, allCurrencyTypes } = useSelector((state) => state.transaction);

  const currencyOptions =
    allCurrencyTypes?.map((item) => ({ title: item?.name, value: item?.code, icon: item?.symbol })) || [];

  useEffect(() => {
    dispatch(fetchAllCurrencyStart());
  }, [dispatch]);

  const handleCurrencyChange = (currencyCode) => {
    dispatch(setSelectedCurrency(currencyCode.value));
  };

  const handleOpen = (content) => {
    dispatch(setModalContent(content));
    dispatch(setOpenAuthPopup(true));
  };

  return {
    t,
    allCurrenyTypesLoading,
    currencyOptions,
    modalContent,
    openAuthPopUp,
    handleOpen,
    userData,
    selectedCurrency,
    handleCurrencyChange,
  };
};

export default useWalletHooks;
