import React, { useEffect, useState } from 'react';
import { Box, Divider, MenuItem, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CustomSelect } from '../../../../components/common-ui/CustomFormInputs/CustomFormInputs';
import CustomSwitch from '../../../../components/common-ui/CustomSwitch/CustomSwitch';
import { PreferencesWrapper } from '../style';
import {
  setDefaultCurrencyStart,
  setDisplayInFiat,
  updateActiveWallet,
  updateWalletBalance,
} from '../../../../redux-saga/user/user.redux';
import { updateCurrencyAmount } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import notify from '../../../../helpers/notify.helpers';

const Preferences = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const fiatWallets = useSelector((state) => state.user.fiatWallets);
  const userWallets = useSelector((state) => state.user.userWallets);
  const activeFiatWallet = useSelector((state) => state.user.activeFiatWallet);
  const activeWallet = useSelector((state) => state.user.activeWallet);
  const displayInFiat = useSelector((state) => state.user.displayInFiat);
  const [ currencyId, setCurrencyId ] = useState('');

  const handleCurrencyChange = (e) => {
    setCurrencyId(e?.target?.value);
    if (currencyId) {
      dispatch(
        setDefaultCurrencyStart({
          isFiat: true,
          currencyId: e?.target?.value,
          toggleModal: false,
        })
      );
    } else {
      notify('ERROR', 'Please select currency');
    }
  };

  useEffect(() => {
    if (activeFiatWallet) {
      setCurrencyId(activeFiatWallet?.currency?.id);
    }
  }, [ activeFiatWallet ]);

  const handleFiatChange = (e) => {
    dispatch(setDisplayInFiat({ checked: e?.target?.checked }));
    if (activeWallet && activeFiatWallet && !e?.target?.checked) {
      dispatch(updateCurrencyAmount({ displayInFiat: false, activeWallet, activeFiatWallet }));
    }
  };

  const handleCurrencyItem = (walletData) => {
    if (walletData) {
      dispatch(
        setDefaultCurrencyStart({
          isFiat: false,
          currencyId: walletData?.currency?.id,
          toggleModal: false,
          default: true,
        })
      );
      dispatch(updateWalletBalance(Number(walletData?.totalAmount).toFixed(9)));
      dispatch(updateActiveWallet(walletData));
    }
  };

  return (
    <PreferencesWrapper>
      <Box className="currency-wrapper">
        <Box className="fiat-heading">
          <Typography variant="h5" className="heading-text">
            Fiat
          </Typography>
          <CustomSwitch
            labelPlacement="start"
            label="Display in Fiat"
            onChange={handleFiatChange}
            checked={displayInFiat}
          />
        </Box>
        <CustomSelect
          inputLabel="Default Fiat Currency"
          fullWidth
          value={currencyId}
          onChange={handleCurrencyChange}
          displayEmpty
        >
          {fiatWallets?.map((item) => (
            <MenuItem key={item?.id} value={item?.currency?.id}>
              {item?.currency?.code}
            </MenuItem>
          ))}
          <MenuItem disabled value="">
            {t('AFFILIATE.SELECT_CURRENCY')}
          </MenuItem>
        </CustomSelect>
      </Box>
      <Divider />
      <Box className="currency-wrapper">
        <Box className="fiat-heading">
          <Typography variant="h5" className="heading-text">
            Crypto
          </Typography>
        </Box>
        <CustomSelect
          inputLabel="Default Crypto Currency"
          fullWidth
          value={activeWallet?.currency?.id || ''}
          displayEmpty
        >
          {userWallets?.map((item) => (
            <MenuItem key={item?.id} value={item?.currency?.id} onClick={() => handleCurrencyItem(item)}>
              {item?.currency?.code}
            </MenuItem>
          ))}
          <MenuItem disabled value="">
            {t('AFFILIATE.SELECT_CURRENCY')}
          </MenuItem>
        </CustomSelect>
      </Box>
    </PreferencesWrapper>
  );
};

export default Preferences;
