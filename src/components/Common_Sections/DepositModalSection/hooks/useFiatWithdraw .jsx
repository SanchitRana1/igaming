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
import pabIcon from '../../../../../public/assets/images/stock-images/PAB.webp';
import bankingTransferIcon from '../../../../../public/assets/images/stock-images/bank-transfer.webp';
import ecuIcon from '../../../../../public/assets/images/stock-images/ECU.webp';
import internationalPaymentsIcon from '../../../../../public/assets/images/stock-images/international-payments.webp';

const currencyIconMap = {
  USD: dollarYellowIcon,
  EUR: euroIcon,
  CLP: clpIcon,
  MXN: mxnIcon,
  PEN: penIcon,
  PAB: pabIcon,
  ECU: ecuIcon,
  BRL: internationalPaymentsIcon,
};

const currencyLabelMap = {
  BRL: 'World Wide',
  PEN: 'PERU',
  PAB: 'PAB',
  ECU: 'ECU',
};

const currencyPayloadMap = {
  ECU: 'USD',
  PAB: 'USD',
  BRL: 'USD',
};

const useFiatWithdraw = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const globalProcessingId = import.meta.env.VITE_PM_GLOBALPROCESSING_ID;
  const monetixId = import.meta.env.VITE_PM_MONETIX_ID;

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
  const currencyOptions = useMemo(() => {
    const providedOptions = Array.from(allSupportedCurrencies).map((currency) => ({
      label: currencyLabelMap[currency] || currency,
      value: currency,
      icon: currencyIconMap[currency] || undefined,
    }));

    const localOnlyCurrencies = [
      'USD',
      // 'PAB', 'ECU'
    ];
    localOnlyCurrencies.forEach((c) => {
      if (!providedOptions.find((opt) => opt.value === c)) {
        providedOptions.push({
          label: currencyLabelMap[c] || c,
          value: c,
          icon: currencyIconMap[c] || undefined,
        });
      }
    });

    return providedOptions;
  }, [allSupportedCurrencies]);

  const filteredSolutionList = useMemo(() => {
    if (!solutionList || !selectedCurrency) return solutionList;

    const effectiveCurrency = currencyPayloadMap[selectedCurrency] || selectedCurrency;

    if (['USD', 'ECU', 'PAB', 'BRL'].includes(selectedCurrency)) {
      const filtered = solutionList.filter((solution) => {
        const supportsCurrency =
          solution.supported_currencies?.includes(effectiveCurrency) || solution.dynamic_currency_supported === 1;

        if (!supportsCurrency) return false;
        const name = (solution?.name || '')?.toLowerCase() || '';
        const id = solution?.id || '';
        // return !name.includes('monetix') || id === "c52309d4-6039-4144-af11-671a73e3f31d";

        if (selectedCurrency === 'ECU') {
          const isGlobal = name.includes('globalprocessing') || name.includes('global') || id === globalProcessingId;
          const isSfpEcuCrd = name.includes('sfp-ecu-crd');
          if (isGlobal || isSfpEcuCrd) return false;

          return name.includes('monetix') || id === monetixId || name.includes('ecu');
        }

        return name.includes('monetix') || id === monetixId;
      });
      if (selectedCurrency === 'PAB') {
        const usdCurrency = currencyPayloadMap.PAB || 'USD';
        const bankTransferOption = {
          id: 'bank-transfer-pab',
          name: 'Bank Transfer',
          logo: bankingTransferIcon,
          supported_currencies: [usdCurrency],
          redirectUrl: 'https://wa.me/+50769759655',
        };
        // If backend didn't include it, append so UI shows the option
        if (!filtered.find((s) => s.id === bankTransferOption.id)) filtered.push(bankTransferOption);
      }

      return filtered;
    }

    return solutionList.filter((solution) => {
      if (!solution.supported_currencies?.includes(selectedCurrency)) return false;
      const name = (solution?.name || '').toLowerCase();
      const id = solution?.id;
      return !name.includes('globalprocessing') || id !== globalProcessingId;
    });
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
    const payloadCurrency = values?.currency || selectedCurrency;
    const mappedCurrency = currencyPayloadMap[payloadCurrency] || payloadCurrency;

    dispatch(
      withDrawFiatStart({
        ...values,
        currency: mappedCurrency,
        currencyCode: mappedCurrency,
        method: selectedSolutionId || values?.method,
        solutionId: selectedSolutionId || values?.solutionId,
      })
    );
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
