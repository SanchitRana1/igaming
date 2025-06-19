import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import { resetFiat, withDrawFiatStart } from '../../../../redux-saga/transactions/transactions.redux';

const useFiatWithdraw = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { isWithDrawFiatLoading, paymentURL, solutionList, isDepositSolutionListLoading } = useSelector(
    (state) => state.transaction
  );
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { fiatWallets } = useSelector((state) => state.user);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [selectedSolutionId, setSelectedSolutionId] = useState(null);
  const currencyOptions =
    fiatWallets?.map(({ Currency }) => ({ label: Currency?.code, value: Currency?.code, icon: Currency?.symbol })) ||
    [];

  const handleCurrencyChange = (currency) => {
    setSelectedCurrency(currency);
  };

  const handleFiatDeposit = (values) => {
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    dispatch(withDrawFiatStart(values));
  };
  useEffect(
    () => () => {
      dispatch(resetFiat());
    },
    []
  );
  return {
    isWithDrawFiatLoading,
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

export default useFiatWithdraw;
