/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable object-curly-spacing */
/* eslint-disable no-unused-vars */
/* eslint-disable array-bracket-spacing */
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { validateDecimalUptoNinePlaces, validateForAlphanumeric } from '../../../../../../utils/formValidation';
import { generateWithdrawalRequestStart } from '../../../../../../redux-saga/coinspaidPayments/coinspaid.redux';
import { toggleWithdrawDepositModal } from '../../../../../../redux-saga/UI/UI.redux';

const useWithdraw = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { generateWithdrawalReqloading, generateWithdrawalReqSuccess, withdrawalValidationDetails, withdrawalFees } =
    useSelector((state) => state.coinsPaid);
  const { activeWallet, userWallets } = useSelector((state) => state.user);
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [walletId, setWalletId] = useState(activeWallet?.id || 'select');
  const [selectedCurrency, setSelectedCurrency] = useState(activeWallet);
  const [errorMsg, setErrorMsg] = useState({
    amount: '',
    walletId: '',
    address: '',
  });

  useEffect(() => {
    if (generateWithdrawalReqSuccess) {
      setAmount('');
      setErrorMsg({
        amount: '',
        walletId: '',
        address: '',
      });
    }
  }, [generateWithdrawalReqSuccess]);

  const handleAmountChange = (amt, validate = false) => {
    if (!validate) {
      setAmount(amt);
    }

    let isValid = true;

    if (amt) {
      const numericAmt = Number(amt);

      if (Number.isNaN(numericAmt)) {
        setErrorMsg((prevState) => ({
          ...prevState,
          amount: t('COMMON.INVALID'),
        }));
        isValid = false;
      } else if (numericAmt === 0) {
        setErrorMsg((prevState) => ({
          ...prevState,
          amount: t('TRANSACTION.MIN_AMOUNT_ISSUE'),
        }));
        isValid = false;
      } else if (numericAmt < withdrawalValidationDetails?.[selectedCurrency?.currency?.code]) {
        setErrorMsg((prevState) => ({
          ...prevState,
          amount: `${t('TRANSACTION.WITHDRAWAL_MIN_AMOUNT')} ${withdrawalValidationDetails?.[selectedCurrency?.currency?.code]} ${selectedCurrency?.currency?.code}`,
        }));
        isValid = false;
      } else if (numericAmt > Number(selectedCurrency?.amount)) {
        setErrorMsg((prevState) => ({
          ...prevState,
          amount: t('HEADER.INSUFFICIENT_BALANCE'),
        }));
        isValid = false;
      } else if (numericAmt > 100000) {
        setErrorMsg((prevState) => ({
          ...prevState,
          amount: t('COMMON.MAX_DEPOSIT_AMOUNT'),
        }));
        isValid = false;
      } else if (!validateDecimalUptoNinePlaces(amt)) {
        setErrorMsg((prevState) => ({
          ...prevState,
          amount: t('TRANSACTION.INVALID_CRYPTO_AMOUNT'),
        }));
        isValid = false;
      } else {
        setErrorMsg((prevState) => ({
          ...prevState,
          amount: '',
        }));
      }
    } else {
      setErrorMsg((prevState) => ({
        ...prevState,
        amount: '',
      }));
    }

    return validate ? isValid : null;
  };

  const handleCurrencyChange = (val) => {
    if (val) {
      setErrorMsg((prevState) => ({
        ...prevState,
        walletId: '',
      }));
    }
    setWalletId(val);
    const currencySelected = userWallets?.find((c) => c.id === val);
    // if (currencySelected?.paymentAddress) {
    //   setAddress(currencySelected?.paymentAddress);
    //   setErrorMsg((prevState) => ({
    //     ...prevState,
    //     address: '',
    //   }));
    // } else {
    setAddress('');
    setErrorMsg((prevState) => ({
      ...prevState,
      address: '',
    }));
    // }
    setSelectedCurrency(currencySelected);
    if (Number(amount) > Number(currencySelected?.amount)) {
      setErrorMsg((prevState) => ({
        ...prevState,
        amount: t('HEADER.INSUFFICIENT_BALANCE'),
      }));
    } else if (errorMsg?.amount === t('HEADER.INSUFFICIENT_BALANCE')) {
      setErrorMsg((prevState) => ({
        ...prevState,
        amount: '',
      }));
    }
  };

  const handleAddressChange = (val, validation = false) => {
    if (!validation) {
      setAddress(val);
    }

    let isValid = true;

    if (val) {
      if (val.length < 15) {
        setErrorMsg((prevState) => ({
          ...prevState,
          address: t('COMMON.INVALID_ADDRESS'),
        }));
        isValid = false;
      } else if (val.length > 60) {
        setErrorMsg((prevState) => ({
          ...prevState,
          address: t('COMMON.MAX_LEN_COINSPAID_ADDRESS'),
        }));
        isValid = false;
      } else if (!validateForAlphanumeric(val)) {
        setErrorMsg((prevState) => ({
          ...prevState,
          address: t('HEADER.INVALID_ADDRESS'),
        }));
        isValid = false;
      } else {
        setErrorMsg((prevState) => ({
          ...prevState,
          address: '',
        }));
      }
    } else {
      setAddress('');
    }

    return validation ? isValid : null;
  };

  const isFormValid = () => {
    let isValid = true;
    if (!walletId || walletId === 'select') {
      setErrorMsg((prevState) => ({
        ...prevState,
        walletId: t('COMMON.REQUIRED'),
      }));
      isValid = false;
    } else {
      setErrorMsg((prevState) => ({
        ...prevState,
        walletId: '',
      }));
    }

    if (!amount) {
      setErrorMsg((prevState) => ({
        ...prevState,
        amount: t('COMMON.REQUIRED'),
      }));
      isValid = false;
    } else if (!handleAmountChange(amount, true)) {
      isValid = false;
    } else {
      setErrorMsg((prevState) => ({
        ...prevState,
        amount: '',
      }));
    }

    if (!address) {
      setErrorMsg((prevState) => ({
        ...prevState,
        address: t('COMMON.REQUIRED'),
      }));
      isValid = false;
    } else if (!handleAddressChange(address, true)) {
      isValid = false;
    } else {
      setErrorMsg((prevState) => ({
        ...prevState,
        address: '',
      }));
    }

    return isValid;
  };

  const handleMaxClick = () => {
    setAmount(selectedCurrency?.amount ? Number(selectedCurrency?.amount)?.toFixed(9) : '0.001');
    if (selectedCurrency?.amount && Number(selectedCurrency?.amount) === 0) {
      setErrorMsg((prevState) => ({
        ...prevState,
        amount: t('TRANSACTION.MIN_AMOUNT_ISSUE'),
      }));
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      dispatch(
        generateWithdrawalRequestStart({
          amount: Number(amount),
          currencyCode: selectedCurrency?.currency?.code,
          address,
        })
      );
    }
  };

  return {
    t,
    errorMsg,
    amount,
    submit,
    handleAmountChange,
    generateWithdrawalReqloading,
    walletId,
    userWallets,
    selectedCurrency,
    handleCurrencyChange,
    address,
    handleAddressChange,
    handleMaxClick,
    withdrawalFees,
  };
};

export default useWithdraw;
