import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import { resetFiat, withDrawFiatStart } from '../../../../redux-saga/transactions/transactions.redux';
import dollarYellowIcon from '../../../../../public/assets/images/stock-images/dollar-yellow.svg';
import euroIcon from '../../../../../public/assets/images/svg-images/EUR.svg';
import clpIcon from '../../../../../public/assets/images/svg-images/CLP.svg';
import mxnIcon from '../../../../../public/assets/images/svg-images/MXN.svg';
import penIcon from '../../../../../public/assets/images/svg-images/PERU.svg';

const currencyIconMap = {
  USD: dollarYellowIcon,
  EUR: euroIcon,
  CLP: clpIcon,
  MXN: mxnIcon,
  PEN: penIcon,
};

const useFiatWithdraw = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { isWithDrawFiatLoading, paymentURL, solutionList, isDepositSolutionListLoading } = useSelector(
    (state) => state.transaction
  );
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [selectedSolutionId, setSelectedSolutionId] = useState(null);
  const [allSupportedCurrencies, setAllSupportedCurrencies] = useState(new Set());
  useEffect(() => {
    if (solutionList && solutionList.length > 0) {
      setAllSupportedCurrencies((prevCurrencies) => {
        const newCurrencies = new Set(prevCurrencies);
        solutionList.forEach((solution) => {
          solution.supported_currencies?.forEach((currency) => {
            newCurrencies.add(currency);
          });
        });
        return newCurrencies;
      });
    }
  }, [solutionList]);
  const currencyOptions = useMemo(
    () =>
      Array.from(allSupportedCurrencies).map((currency) => ({
        label: currency === 'BRL' ? 'International Payments' : currency && currency === 'PEN' ? 'PERU' : currency,
        value: currency,
        icon: currencyIconMap[currency] || currency?.symbol,
      })),
    [allSupportedCurrencies]
  );

  const filteredSolutionList = useMemo(() => {
    if (!solutionList || !selectedCurrency) return solutionList;

    return solutionList.filter(
      (solution) =>
        solution.supported_currencies?.includes(selectedCurrency) &&
        !solution?.name?.toLowerCase().includes('globalprocessing')
    );
  }, [solutionList, selectedCurrency]);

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
    [dispatch]
  );
  return {
    isWithDrawFiatLoading,
    currencyOptions,
    selectedCurrency,
    handleCurrencyChange,
    handleFiatDeposit,
    paymentURL,
    solutionList: filteredSolutionList,
    isDepositSolutionListLoading,
    selectedSolutionId,
    setSelectedSolutionId,
  };
};

export default useFiatWithdraw;
