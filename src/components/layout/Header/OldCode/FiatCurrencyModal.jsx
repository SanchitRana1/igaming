import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, MenuItem, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomDialog from '../../../common-ui/CustomDialog/CustomDialog';
import { toggleFiatModal } from '../../../../redux-saga/UI/UI.redux';
import { setDefaultCurrencyStart } from '../../../../redux-saga/user/user.redux';
import { CustomSelect } from '../../../common-ui/CustomFormInputs/CustomFormInputs';
import { CustomMainButton } from '../../../common-ui/CustomButtons/CustomButton';
import { SubmitLoaderWrapper } from '../../Popup/style';
import notify from '../../../../helpers/notify.helpers';
import { FialModalWrapper } from './style';
import { compareInString } from '../../../../helpers/helper';
import { setLocalStorage } from '../../../../utils/storage';

const FiatCurrencyModal = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [ currencyId, setCurrencyId ] = useState('');
  const isFiatModalOpen = useSelector((state) => state.UI.isFiatModalOpen);
  const fiatWallets = useSelector((state) => state.user.fiatWallets);
  const defaultCurrencyLoading = useSelector((state) => state.user.defaultCurrencyLoading);
  const activeFiatWallet = useSelector((state) => state.user.activeFiatWallet);

  const toggleModal = () => {
    dispatch(toggleFiatModal());
  };

  useEffect(() => {
    setCurrencyId(activeFiatWallet?.currency?.id);
  }, [ activeFiatWallet ]);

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
    <CustomDialog
      dialogOpen={isFiatModalOpen}
      handleDialogClose={(event, reason) => {
        if (reason === 'backdropClick') {
          return;
        }
        toggleModal();
      }}
      aria-labelledby="customized-dialog-title"
    >
      <FialModalWrapper>
        <Typography variant="h5">Select Fiat Currency</Typography>
        <Typography style={{ margin: '1rem 0 0.5rem 0', display: 'flex', justifyContent: 'center' }} variant="span">
          Selected Currency - {activeFiatWallet?.currency?.code || ''}
        </Typography>
        <Box className="fiat-content-wrapper">
          <CustomSelect
            fullWidth
            value={currencyId}
            onChange={handleCurrencyChange}
            // error={!!errorMsg?.walletId}
            displayEmpty
            // inputLabel={errorMsg?.walletId || t('AFFILIATE.CURRENCY')}
            // IconComponent={CaretDownIcon}
          >
            <MenuItem disabled value="">
              {t('AFFILIATE.SELECT_CURRENCY')}
            </MenuItem>
            {fiatWallets?.map((item) => (
              <MenuItem key={item?.id} value={item?.currency?.id}>
                {item?.currency?.code}
              </MenuItem>
            ))}
          </CustomSelect>
          <CustomMainButton disabled={defaultCurrencyLoading} onClick={handleSubmitBtn}>
            {defaultCurrencyLoading ? <SubmitLoaderWrapper /> : 'Submit'}
          </CustomMainButton>
        </Box>
      </FialModalWrapper>
    </CustomDialog>
  );
};

export default FiatCurrencyModal;
