import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import { depositFiatStart } from '../../../../redux-saga/transactions/transactions.redux';

const useFiatDeposit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { isDepositFiatLoading, paymentURL, solutionList, isDepositSolutionListLoading } = useSelector(
    (state) => state.transaction
  );
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);

  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [selectedSolutionId, setSelectedSolutionId] = useState(null);

  const currencyOptions = [
    {
      label: 'USD',
      value: 'USD',
      icon: '',
    },
  ];

  const handleCurrencyChange = (currency) => {
    setSelectedCurrency(currency);
  };

  const handleFiatDeposit = (values) => {
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    dispatch(depositFiatStart(values));
  };

  return {
    isDepositFiatLoading,
    currencyOptions,
    selectedCurrency,
    handleCurrencyChange,
    handleFiatDeposit,
    paymentURL,
    solutionList,
    isDepositSolutionListLoading,
    selectedSolutionId,
    setSelectedSolutionId,
  };
};

export default useFiatDeposit;
