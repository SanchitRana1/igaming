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
  // setSelectedCurrencyStart,
} from '../../../../redux-saga/transactions/transactions.redux';

const DEFAULT_AMOUNT = 30;

const useBuyCrypto = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { fiatWallets } = useSelector((state) => state.user);
  const { allCurrencyTypes, convertedCryptoAmount } = useSelector((state) => state.transaction);
  const [networkOptions, setNetworkOptions] = useState([]);

  const [selectedCurrency, setSelectedCurrency] = useState('');
  const [toCurrencyCode, setToCurrencyCode] = useState('');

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

  useEffect(() => {
    if (!fiatCurrencyOptions.length || !cryptoCurrencyOptions.length || !allCurrencyTypes?.length) return;

    const defaultFiat = fiatCurrencyOptions[0]?.value || '';
    const defaultCrypto = 'BTC' || '';
    const defaultNetworks = getNetworkOptionsByCurrencyCode(defaultCrypto);
    const defaultNetwork = defaultNetworks?.[0]?.value || '';

    setNetworkOptions(defaultNetworks);

    dispatch(setSelectedCurrencyStart(defaultCrypto));
    dispatch(
      convetCryptoAmountStart({
        fromCurrencyCode: defaultFiat,
        amount: DEFAULT_AMOUNT,
        toCurrencyCode: defaultNetwork || defaultCrypto,
      })
    );
  }, [fiatCurrencyOptions.length, cryptoCurrencyOptions.length]);

  const handleFiatCurrency = (code) => {
    setSelectedCurrency(code);
  };

  const handleCryptoCurrency = (code, values, setFieldValue) => {
    const networks = getNetworkOptionsByCurrencyCode(code);
    const networkCode = networks?.[0]?.value || '';
    setNetworkOptions(networks);
    setFieldValue('cryptoCode', code);
    setFieldValue('toCurrencyCode', networkCode);

    dispatch(
      convetCryptoAmountStart({
        fromCurrencyCode: values.fromCurrencyCode,
        amount: values.amount,
        toCurrencyCode: networkCode || code,
      })
    );
  };

  const handleNetworkCurrency = (code, values, setFieldValue) => {
    setToCurrencyCode(code);
    setFieldValue('toCurrencyCode', code);
    dispatch(
      convetCryptoAmountStart({
        fromCurrencyCode: values.fromCurrencyCode,
        amount: values.amount,
        toCurrencyCode: code,
      })
    );
  };
  const handleAmountChange = (amount, values) => {
    dispatch(
      convetCryptoAmountStart({
        toCurrencyCode: values?.toCurrencyCode || values?.cryptoCode,
        fromCurrencyCode: values.fromCurrencyCode,
        amount,
      })
    );
  };

  const handleBuyCrypto = (values) => {
    if (!isLoggedIn || !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      navigate('/account/profile');
      return;
    }
    dispatch(depositFiatStart(values));
  };

  useEffect(() => () => dispatch(resetFiat()), []);

  return {
    selectedCurrency,
    toCurrencyCode,
    DEFAULT_AMOUNT,
    fiatCurrencyOptions,
    cryptoCurrencyOptions,
    convertedCryptoAmount,
    networkOptions,
    handleFiatCurrency,
    handleCryptoCurrency,
    handleNetworkCurrency,
    handleBuyCrypto,
    handleAmountChange,
  };
};

export default useBuyCrypto;
