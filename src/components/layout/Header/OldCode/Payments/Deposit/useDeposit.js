/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable object-curly-spacing */
/* eslint-disable no-unused-vars */
/* eslint-disable array-bracket-spacing */
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  generateDepositCodeStart,
  resetGeneratedCode,
} from '../../../../../redux-saga/coinspaidPayments/coinspaid.redux';
import notify from '../../../../../helpers/notify.helpers';
import { bonusVerificationStart } from '../../../../../redux-saga/depositBonus/depositBonus.redux';

const useDeposit = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userWallets, activeWallet } = useSelector((state) => state.user);
  const { loading, generatedQrCode, depositValidationDetails, depositFees } = useSelector((state) => state.coinsPaid);
  const { bonusApplicationNoteDetails } = useSelector((state) => state.depositBonus);

  const [selectedCurrency, setSelectedCurrency] = useState(activeWallet);
  const [walletId, setWalletId] = useState(activeWallet?.id || 'select');
  const [bonusCode, setBonusCode] = useState('');
  const [copySuccess, setCopySuccess] = useState('');
  const [errorMsg, setErrorMsg] = useState({
    walletId: '',
    bonusCode,
  });
  const [walletIdValidationAmt, setWalletIdValidationAmt] = useState(
    `${depositValidationDetails[activeWallet?.currency?.code]} ${activeWallet?.currency?.code}` || ''
  );

  const handleBonusCodeChange = (val) => {
    if (val?.length) {
      setErrorMsg((prevState) => ({
        ...prevState,
        bonusCode: '',
      }));
    }
    setBonusCode(val);
  };

  const handleCurrencyChange = (val) => {
    dispatch(resetGeneratedCode());
    if (val) {
      setErrorMsg((prevState) => ({
        ...prevState,
        walletId: '',
        bonusCode: '',
      }));
    }
    setWalletId(val);
    const currencySelected = userWallets?.find((c) => c.id === val);
    setWalletIdValidationAmt(
      `${depositValidationDetails[currencySelected?.currency?.code]} ${currencySelected?.currency?.code}`
    );
    setSelectedCurrency(currencySelected);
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
    return isValid;
  };

  const submit = (e) => {
    e.preventDefault();

    if (isFormValid()) {
      if (!selectedCurrency?.paymentAddress) {
        dispatch(generateDepositCodeStart({ currencyCode: selectedCurrency?.currency?.code })); // amount: Number(amount),
      }
    }
  };

  const handleCopy = () => {
    const add = selectedCurrency?.paymentAddress ? selectedCurrency?.paymentAddress : generatedQrCode;
    navigator.clipboard.writeText(add).then(
      () => {
        setCopySuccess('Copied!');
        notify('SUCCESS', 'Copied');
        setTimeout(() => setCopySuccess(''), 2000);
      },
      (err) => {
        setCopySuccess('Failed to copy!');
        notify('ERROR', 'Failed to copy!');
        setTimeout(() => setCopySuccess(''), 2000);
      }
    );
  };

  const handleBonusCodeVerification = () => {
    if (!bonusCode?.length) {
      setErrorMsg((prevState) => ({
        ...prevState,
        bonusCode: t('COMMON.REQUIRED'),
      }));
    } else {
      const data = {
        code: bonusCode,
        currencyId: Number(selectedCurrency?.currency?.id),
      };

      dispatch(bonusVerificationStart(data));
    }
  };

  return {
    t,
    errorMsg,
    submit,
    loading,
    walletId,
    setWalletId,
    userWallets,
    selectedCurrency,
    handleCurrencyChange,
    copySuccess,
    handleCopy,
    generatedQrCode,
    bonusCode,
    handleBonusCodeChange,
    handleBonusCodeVerification,
    walletIdValidationAmt,
    depositFees,
    bonusApplicationNoteDetails,
  };
};

export default useDeposit;
