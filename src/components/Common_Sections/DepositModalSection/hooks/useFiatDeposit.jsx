import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import {
  depositFiatStart,
  depositSolutionListFiatStart,
  resetFiat,
} from '../../../../redux-saga/transactions/transactions.redux';
// import dollarYellowIcon from '../../../../../public/assets/images/stock-images/dollar-yellow.svg';
// import euroIcon from '../../../../../public/assets/images/svg-images/EUR.svg';
// import clpIcon from '../../../../../public/assets/images/svg-images/CLP.svg';
// import mxnIcon from '../../../../../public/assets/images/svg-images/MXN.svg';
// import penIcon from '../../../../../public/assets/images/svg-images/PERU.svg';
import bankingTransferIcon from '../../../../../public/assets/images/stock-images/bank-transfer.webp';
// import pabIcon from '../../../../../public/assets/images/stock-images/PAB.webp';
// import ecuIcon from '../../../../../public/assets/images/stock-images/ECU.webp';
// import internationalPaymentsIcon from '../../../../../public/assets/images/stock-images/international-payments.webp';

// const currencyIconMap = {
//   USD: dollarYellowIcon,
//   EUR: euroIcon,
//   CLP: clpIcon,
//   MXN: mxnIcon,
//   PEN: penIcon,
//   PAB: pabIcon,
//   ECU: ecuIcon,
//   BRL: internationalPaymentsIcon,
// };
// const currencyLabelMap = {
//   BRL: 'World Wide',
//   PEN: 'PERU',
//   PAB: 'PAB',
//   ECU: 'ECU',
// };

const currencyPayloadMap = {
  ECU: 'USD',
  PAB: 'USD',
};

const visibleCurrencies = ['USD'];

const useFiatDeposit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  // const globalProcessingId = import.meta.env.VITE_PM_GLOBALPROCESSING_ID;
  // const monetixId = import.meta.env.VITE_PM_MONETIX_ID;

  const { isDepositFiatLoading, allCurrencyTypes, paymentURL, solutionList, isDepositSolutionListLoading } =
    useSelector((state) => state.transaction);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);

  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [bonusType, setBonusType] = useState('');
  const [selectedSolutionId, setSelectedSolutionId] = useState(null);

  // const [allSupportedCurrencies, setAllSupportedCurrencies] = useState(new Set());
  // useEffect(() => {
  //   if (solutionList && solutionList.length > 0) {
  //     setAllSupportedCurrencies((prevCurrencies) => {
  //       const newCurrencies = new Set(prevCurrencies);
  //       solutionList.forEach((solution) => {
  //         solution.supported_currencies?.forEach((currency) => {
  //           newCurrencies.add(currency);
  //         });
  //       });
  //       return newCurrencies;
  //     });
  //   }
  // }, [solutionList]);

  const currencyOptions = useMemo(
    () =>
      allCurrencyTypes
        ?.filter(({ type, code }) => type === 'fiat' && visibleCurrencies.includes(code))
        .map(({ code, symbol }) => ({
          label: code,
          value: code,
          icon: symbol,
        })) || [],
    [allCurrencyTypes]
  );
  // const currencyOptions = useMemo(() => {
  //   const providedOptions = Array.from(allSupportedCurrencies).map((currency) => ({
  //     label: currencyLabelMap[currency] || currency,
  //     value: currency,
  //     icon: currencyIconMap[currency] || undefined,
  //   }));
  //   const localOnlyCurrencies = [
  //     'USD',
  //     // 'PAB', 'ECU'
  //   ];
  //   localOnlyCurrencies.forEach((c) => {
  //     if (!providedOptions.find((opt) => opt.value === c)) {
  //       providedOptions.push({
  //         label: currencyLabelMap[c] || c,
  //         value: c,
  //         icon: currencyIconMap[c] || undefined,
  //       });
  //     }
  //   });

  //   return providedOptions;
  // }, [allSupportedCurrencies]);

  const filteredSolutionList = useMemo(() => {
    if (!solutionList || !selectedCurrency) return [];

    const effectiveCurrency = currencyPayloadMap[selectedCurrency] || selectedCurrency;

    // filter only by supported currencies
    const filtered = solutionList?.filter((solution) => solution?.supported_currencies?.includes(effectiveCurrency));

    // add static Bank Transfer only for USD
    if (selectedCurrency === 'USD') {
      const bankTransferOption = {
        id: 'bank-transfer-pab',
        name: 'Bank Transfer',
        logo: bankingTransferIcon,
        supported_currencies: ['USD'],
        redirectUrl: 'https://wa.me/+50769759655',
      };

      const alreadyExists = filtered.some((solution) => solution.id === bankTransferOption.id);

      if (!alreadyExists) {
        filtered.push(bankTransferOption);
      }
    }

    return filtered;
  }, [solutionList, selectedCurrency]);

  // const filteredSolutionList = useMemo(() => {
  //   if (!solutionList || !selectedCurrency) return solutionList;
  //   const effectiveCurrency = currencyPayloadMap[selectedCurrency] || selectedCurrency;

  //   if (['USD', 'ECU', 'PAB', 'BRL'].includes(selectedCurrency)) {
  //     const filtered = solutionList.filter((solution) => {
  //       const supportsCurrency =
  //         solution?.supported_currencies?.includes(effectiveCurrency) || solution?.dynamic_currency_supported === 1;

  //       if (!supportsCurrency) return false;
  //       const name = (solution?.name || '')?.toLowerCase() || '';
  //       const id = solution?.id || '';
  //       // if (selectedCurrency === 'ECU') {
  //       //   return name.includes('globalprocessing') || name.includes('global') || name.includes('ecu');
  //       // }
  //       if (selectedCurrency === 'ECU') {
  //         return id === globalProcessingId || name.includes('global') || name.includes('ecu');
  //       }

  //       return name.includes('globalprocessing') || name.includes('global') || id === globalProcessingId;
  //     });
  //     if (['USD'].includes(selectedCurrency)
  //       // selectedCurrency === 'PAB'
  //     ) {
  //       const usdCurrency = currencyPayloadMap.PAB || 'USD';
  //       const bankTransferOption = {
  //         id: 'bank-transfer-pab',
  //         name: 'Bank Transfer',
  //         logo: bankingTransferIcon,
  //         supported_currencies: [usdCurrency],
  //         // redirectUrl: 'https://wa.me/+50764260908',
  //         redirectUrl: 'https://wa.me/+50769759655',
  //       };
  //       if (!filtered.find((s) => s.id === bankTransferOption.id)) filtered.push(bankTransferOption);
  //     }

  //     return filtered;
  //   }

  //   return solutionList.filter((solution) => {
  //     if (!solution.supported_currencies?.includes(effectiveCurrency)) return false;
  //     const name = (solution?.name || '').toLowerCase();
  //     const id = solution?.id || '';
  //     return !name.includes('monetix') || id === monetixId;
  //   });
  // }, [solutionList, selectedCurrency]);

  useEffect(() => {
    if (currencyOptions.length > 0 && !currencyOptions.find((option) => option.value === selectedCurrency)) {
      setSelectedCurrency(currencyOptions[0].value);
    }
  }, [currencyOptions, selectedCurrency, bonusType]);

  useEffect(
    () => () => {
      dispatch(resetFiat());
    },
    [dispatch]
  );
  const handleCurrencyChange = (currency) => {
    setSelectedCurrency(currency);
  };

  const handleFiatDeposit = (values) => {
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    const payloadCurrency = values?.currencyCode || values?.currency || selectedCurrency;
    const mappedCurrency = currencyPayloadMap[payloadCurrency] || payloadCurrency;
    const payload = {
      amount: values?.amount,
      currencyCode: mappedCurrency,
      cardNumber: values?.cardNumber?.replace(/\s/g, ''),
      cvv: values?.cvv,
      expiryMonth: values?.expiryMonth,
      expiryYear: values?.expiryYear,
      holderName: values?.holderName,
      solutionId: values?.solutionId,
    };

    dispatch(depositFiatStart(payload));
  };

  useEffect(() => {
    dispatch(
      depositSolutionListFiatStart({
        // currencyCode: selectedCurrency,
        type: 'deposit',
      })
    );
  }, [dispatch]);

  return {
    isDepositFiatLoading,
    currencyOptions,
    selectedCurrency,
    handleCurrencyChange,
    handleFiatDeposit,
    bonusType,
    setBonusType,
    paymentURL,
    solutionList: filteredSolutionList,
    // solutionList: solutions,
    isDepositSolutionListLoading,
    selectedSolutionId,
    setSelectedSolutionId,
  };
};

export default useFiatDeposit;
