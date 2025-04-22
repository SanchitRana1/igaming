import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, MenuItem, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { setDefaultCurrencyStart } from '../../../../redux-saga/user/user.redux';
import { toggleFiatModal } from '../../../../redux-saga/UI/UI.redux';
import { compareInString } from '../../../../helpers/helper';
import { setLocalStorage } from '../../../../utils/storage';
import notify from '../../../../helpers/notify.helpers';
import { FialModalWrapper } from '../style';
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
    setCurrencyId(activeFiatWallet?.currency?.id);
  }, [activeFiatWallet]);

  const handleCurrencyChange = (e) => {
    setCurrencyId(e.target.value);
  };

  const handleSubmitBtn = () => {
    if (compareInString(activeFiatWallet?.currency?.id, currencyId)) {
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
      <FialModalWrapper>
        <Typography variant="h5">Select Fiat Currency</Typography>
        <Typography style={{ margin: '1rem 0 0.5rem 0', display: 'flex', justifyContent: 'center' }} variant="span">
          Selected Currency - {activeFiatWallet?.currency?.code || ''}
        </Typography>
        <Box className="fiat-content-wrapper">
          <CustomTextField
            fullWidth
            inputType="selectField"
            value={currencyId}
            onChange={handleCurrencyChange}
            name="transactionType"
            options={fiatWallets?.map((item) => (
              <MenuItem key={item?.id} value={item?.currency?.id}>
                {item?.currency?.code}
              </MenuItem>
            ))}
            inputLabel={t('transactionType')}
            required
          />
          <CustomButton disabled={defaultCurrencyLoading} onClick={handleSubmitBtn}>
            {defaultCurrencyLoading ? 'Loading' : 'Submit'}
          </CustomButton>
        </Box>
      </FialModalWrapper>
    </TransactionsModalWrapper>
  );
};

export default FiatCurrencyModal;
