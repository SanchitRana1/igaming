import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import {
  depositSolutionListFiatStart,
  resetFiat,
  withDrawFiatStart,
} from '../../../../redux-saga/transactions/transactions.redux';
// import dollarYellowIcon from '../../../../../public/assets/images/stock-images/dollar-yellow.svg';
// import euroIcon from '../../../../../public/assets/images/svg-images/EUR.svg';
// import clpIcon from '../../../../../public/assets/images/svg-images/CLP.svg';
// import mxnIcon from '../../../../../public/assets/images/svg-images/MXN.svg';
// import penIcon from '../../../../../public/assets/images/svg-images/PERU.svg';
// import pabIcon from '../../../../../public/assets/images/stock-images/PAB.webp';
// import bankingTransferIcon from '../../../../../public/assets/images/stock-images/bank-transfer.webp';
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
  BRL: 'USD',
};

const visibleCurrencies = ['USD'];

const useFiatWithdraw = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  // const globalProcessingId = import.meta.env.VITE_PM_GLOBALPROCESSING_ID;
  // const monetixId = import.meta.env.VITE_PM_MONETIX_ID;

  const { allCurrencyTypes, isWithDrawFiatLoading, paymentURL, solutionList, isDepositSolutionListLoading } =
    useSelector((state) => state.transaction);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [selectedSolutionId, setSelectedSolutionId] = useState(null);

  // const solutionList = [
  //   {
  //     "id": "1",
  //     "solution_code": "card_payout_usd_mc",
  //     "name": "Card Payout (Mastercard)",
  //     "logo": "",
  //     "type": "Card Payout",
  //     "payment_type": "Card Payout",
  //     "enable_deposit": false,
  //     "enable_bank_payout": false,
  //     "enable_card_payout": true,
  //     "supported_currencies": [
  //       "USD"
  //     ],
  //     "limits": {
  //       "maxWithdraw": 1900,
  //       "minWithdraw": 1
  //     },
  //     "required_fields": [],
  //     "deposit_fee_pct": "0.00",
  //     "deposit_fee_fixed": "0.00",
  //     "withdrawal_fee_pct": "3.90",
  //     "withdrawal_fee_fixed": "0.80",
  //     "is_redirect": false,
  //     "display_order": 10,
  //     "is_recommended": false,
  //     "aggregator": "gtxpoint",
  //     "provider_name": "Monetix"
  //   },
  //   {
  //     "id": "1",
  //     "solution_code": "card_payout_usd_visa",
  //     "name": "Card Payout (Visa)",
  //     "logo": "",
  //     "type": "Card Payout",
  //     "payment_type": "Card Payout",
  //     "enable_deposit": false,
  //     "enable_bank_payout": false,
  //     "enable_card_payout": true,
  //     "supported_currencies": [
  //       "USD"
  //     ],
  //     "limits": {
  //       "maxWithdraw": 1900,
  //       "minWithdraw": 1
  //     },
  //     "required_fields": [],
  //     "deposit_fee_pct": "0.00",
  //     "deposit_fee_fixed": "0.00",
  //     "withdrawal_fee_pct": "3.90",
  //     "withdrawal_fee_fixed": "0.80",
  //     "is_redirect": false,
  //     "display_order": 10,
  //     "is_recommended": false,
  //     "aggregator": "gtxpoint",
  //     "provider_name": "Monetix"
  //   }
  // ]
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

  // const filteredSolutionList = useMemo(() => {
  //   if (!solutionList || !selectedCurrency) return solutionList;

  //   const effectiveCurrency = currencyPayloadMap[selectedCurrency] || selectedCurrency;

  //   if (['USD', 'ECU', 'PAB', 'BRL'].includes(selectedCurrency)) {
  //     const filtered = solutionList.filter((solution) => {
  //       const supportsCurrency =
  //         solution.supported_currencies?.includes(effectiveCurrency) || solution.dynamic_currency_supported === 1;

  //       if (!supportsCurrency) return false;
  //       const name = (solution?.name || '')?.toLowerCase() || '';
  //       const id = solution?.id || '';
  //       // return !name.includes('monetix') || id === "c52309d4-6039-4144-af11-671a73e3f31d";

  //       if (selectedCurrency === 'ECU') {
  //         const isGlobal = name.includes('globalprocessing') || name.includes('global') || id === globalProcessingId;
  //         const isSfpEcuCrd = name.includes('sfp-ecu-crd');
  //         if (isGlobal || isSfpEcuCrd) return false;

  //         return name.includes('monetix') || id === monetixId || name.includes('ecu');
  //       }

  //       return name.includes('monetix') || id === monetixId;
  //     });
  //     if (selectedCurrency === 'PAB') {
  //       const usdCurrency = currencyPayloadMap.PAB || 'USD';
  //       const bankTransferOption = {
  //         id: 'bank-transfer-pab',
  //         name: 'Bank Transfer',
  //         logo: bankingTransferIcon,
  //         supported_currencies: [usdCurrency],
  //         redirectUrl: 'https://wa.me/+50769759655',
  //       };
  //       // If backend didn't include it, append so UI shows the option
  //       if (!filtered.find((s) => s.id === bankTransferOption.id)) filtered.push(bankTransferOption);
  //     }

  //     return filtered;
  //   }

  //   return solutionList.filter((solution) => {
  //     if (!solution.supported_currencies?.includes(selectedCurrency)) return false;
  //     const name = (solution?.name || '').toLowerCase();
  //     const id = solution?.id;
  //     return !name.includes('globalprocessing') || id !== globalProcessingId;
  //   });
  // }, [solutionList, selectedCurrency]);
  const filteredSolutionList = useMemo(() => {
    if (!solutionList || !selectedCurrency) return solutionList;

    const effectiveCurrency = currencyPayloadMap[selectedCurrency] || selectedCurrency;

    return solutionList.filter((solution) => solution.supported_currencies?.includes(effectiveCurrency));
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
        cardPan: values?.cardPan?.replace(/\s/g, ''),
        method: selectedSolutionId || values?.method,
        solutionId: selectedSolutionId || values?.solutionId,
      })
    );
  };
  useEffect(() => {
    dispatch(
      depositSolutionListFiatStart({
        // currencyCode: selectedCurrency,
        type: 'withdraw',
      })
    );
  }, [dispatch]);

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
