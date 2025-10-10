import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { setDefaultCurrencyStart } from '../../../../redux-saga/user/user.redux';
import { toggleFiatModal } from '../../../../redux-saga/UI/UI.redux';
import { compareInString } from '../../../../helpers/helper';
import { setLocalStorage } from '../../../../utils/storage';
import notify from '../../../../helpers/notify.helpers';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import TransactionsModalWrapper from '../../../../pages/DepositWithdrawModal/style';

const FiatCurrencyModal = () => {
  const dispatch = useDispatch();
  const [currencyId, setCurrencyId] = useState('');
  const fiatWallets = useSelector((state) => state.user.fiatWallets);
  const defaultCurrencyLoading = useSelector((state) => state.user.defaultCurrencyLoading);
  const activeFiatWallet = useSelector((state) => state.user.activeFiatWallet);
  const { t } = useTranslation();

  useEffect(() => {
    setCurrencyId(activeFiatWallet?.Currency?.id);
  }, [activeFiatWallet]);

  const handleCurrencyChange = (e) => {
    setCurrencyId(e.target.value);
  };

  const handleSubmitBtn = () => {
    if (compareInString(activeFiatWallet?.Currency?.id, currencyId)) {
      setLocalStorage('fiatCurrency', activeFiatWallet);
      dispatch(toggleFiatModal());
      return;
    }
    if (currencyId) {
      dispatch(
        setDefaultCurrencyStart({
          isFiat: true,
          currencyId,
          toggleModal: true,
        })
      );
    } else {
      notify('ERROR', 'Please select currency');
    }
  };
  return (
    <TransactionsModalWrapper className="transactions-modal-wrapper">
      <Box className="fiat-modal-content-wrap">
        <Typography variant="h1" className="dialog-title-text">
          Select Fiat Currency
        </Typography>

        <Box className="fiat-modal-content-box">
          <Typography variant="body1" className="selected-currency-text">
            Selected Currency - <Typography component="span">{activeFiatWallet?.Currency?.code || ''}</Typography>
          </Typography>

          <CustomTextField
            inputType="selectField"
            value={currencyId}
            inputLabel={t('transactionType')}
            name="transactionType"
            onChange={handleCurrencyChange}
            fullWidth
            required
            options={fiatWallets?.map((item) => ({
              label: item?.Currency?.code,
              value: item?.Currency?.id,
            }))}
          />
          <CustomButton buttonType="primary" disabled={defaultCurrencyLoading} onClick={handleSubmitBtn} fullWidth>
            {defaultCurrencyLoading ? 'Loading...' : 'Submit'}
          </CustomButton>
        </Box>
      </Box>
    </TransactionsModalWrapper>
  );
};

export default FiatCurrencyModal;
