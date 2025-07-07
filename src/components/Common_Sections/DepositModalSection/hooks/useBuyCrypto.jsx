import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import {
  convetCryptoAmountStart,
  depositFiatStart,
  resetFiat,
  setSelectedCurrencyStart,
} from '../../../../redux-saga/transactions/transactions.redux';

const useBuyCrypto = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { fiatWallets } = useSelector((state) => state.user);
  const { allCurrencyTypes, convertedCryptoAmount } = useSelector((state) => state.transaction);

  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [networkOptions, setNetworkOptions] = useState([]);

  const fiatCurrencyOptions =
    fiatWallets?.map(({ Currency }) => ({
      label: Currency?.code,
      value: Currency?.code,
      icon: Currency?.symbol,
    })) || [];

  const cryptoCurrencyOptions =
    allCurrencyTypes
      ?.filter(({ type }) => type !== 'fiat')
      .map(({ code, symbol }) => ({
        label: code,
        value: code,
        icon: symbol,
      })) || [];

  const getNetworkOptionsByCurrencyCode = (currencyCode) => {
    const selected = allCurrencyTypes?.find((c) => c.code === currencyCode);
    return (
      selected?.CurrencyNetworks?.map(({ name, code, symbol }) => ({
        label: name,
        value: code,
        icon: symbol,
      })) || []
    );
  };

  const handleCryptoCurrency = async (cryptoCode, values, setFieldValue) => {
    const filteredNetworks = getNetworkOptionsByCurrencyCode(cryptoCode);
    setNetworkOptions(filteredNetworks);

    await setFieldValue('cryptoCode', cryptoCode);
    await setFieldValue('networkCode', filteredNetworks?.[0]?.value || '');

    dispatch(setSelectedCurrencyStart(cryptoCode));
  };
  const getCovertedAmount = ({ values }) => {
    if (values?.fiatValue && (values?.networkCode || values?.cryptoCode)) {
      dispatch(convetCryptoAmountStart({ ...values, extraCharge: true }));
    }
  };

  const handleNetworkCurrency = (networkCode, values, setFieldValue) => {
    if (!networkCode || networkCode === values.networkCode) return;
    setFieldValue('networkCode', networkCode);
    const data = {
      withdrawalAmount: values.fiatValue,
      fromCurrencyCode: values.currencyCode,
      toCurrencyCode: networkCode || values.cryptoCode,
    };
    dispatch(convetCryptoAmountStart(data));
    getCovertedAmount({ values });
  };

  const handleFiatCurrency = (currencyCode) => {
    setSelectedCurrency(currencyCode);
  };

  const handleBuyCrypto = (values) => {
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    console.log('Buy Crypto Values:', values);
    dispatch(depositFiatStart(values));
  };

  // Reset on unmount
  useEffect(() => () => dispatch(resetFiat()), []);

  return {
    selectedCurrency,
    fiatCurrencyOptions,
    cryptoCurrencyOptions,
    networkOptions,
    convertedCryptoAmount,
    getCovertedAmount,
    handleFiatCurrency,
    handleCryptoCurrency,
    handleNetworkCurrency,
    handleBuyCrypto,
  };
};

export default useBuyCrypto;
