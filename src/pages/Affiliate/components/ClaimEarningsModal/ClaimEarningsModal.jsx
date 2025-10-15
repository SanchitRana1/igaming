import React, { useState, useEffect } from 'react';
import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CurrencyDropdown from '../../../../components/Common_Sections/DepositModalSection/components/child-components/CurrencyDropdown';
import { translateLanguage } from '../../../../translation';
import {
  CommonStyleWrapper,
  DepositWrapper,
} from '../../../../components/Common_Sections/DepositModalSection/components/sub-components/style';
import useClaimEarnings from '../../hooks/useClaimEarnings';
import { fetchEarningsStart } from '../../../../redux-saga/affiliate/affiliate.redux';

const ClaimEarningsModal = ({ open, onClose }) => {
  const t = translateLanguage;
  const dispatch = useDispatch();
  const userWallets = useSelector((state) => state.user?.userWallets);
  const earnings = useSelector((state) => state.affiliate?.earnings);
  const [selectedCurrency, setSelectedCurrency] = useState('');

  const { cryptoAmount, fetchCryptoAmountLoading, claimAffiliateEarningsLoading, fetchCryptoAmount, claimEarnings } =
    useClaimEarnings();

  const isBonusWallet = (wallet) => {
    if (!wallet) return false;
    if (wallet.isBonus || wallet?.is_bonus) return true;
    const code = wallet?.Currency?.code;
    const type = wallet?.Currency?.type;
    if (typeof code === 'string' && code.toLowerCase().includes('bonus')) return true;
    if (typeof type === 'string' && type.toLowerCase().includes('bonus')) return true;
    return false;
  };

  const currencyOptions =
    userWallets
      ?.filter((wallet) => !isBonusWallet(wallet))
      .map((wallet) => ({
        label: wallet?.Currency?.code,
        value: wallet?.Currency?.code,
        icon: wallet?.Currency?.symbol,
      })) || [];

  // Fetch earnings if not available when modal opens
  useEffect(() => {
    if (open && !earnings) {
      dispatch(fetchEarningsStart());
    }
  }, [open, earnings, dispatch]);

  const handleCurrencySelect = (option) => {
    setSelectedCurrency(option.value);
  };

  useEffect(() => {
    if (
      selectedCurrency &&
      earnings &&
      earnings.totalClaimableEarning !== undefined &&
      earnings.totalClaimableEarning !== null
    ) {
      fetchCryptoAmount(selectedCurrency, earnings.totalClaimableEarning);
    }
  }, [selectedCurrency, earnings, fetchCryptoAmount]);

  const handleClaim = () => {
    if (selectedCurrency && earnings.totalClaimableEarning) {
      const selectedWallet = userWallets?.find((wallet) => wallet?.Currency?.code === selectedCurrency);
      if (selectedWallet) {
        claimEarnings(selectedCurrency, earnings.totalClaimableEarning, selectedWallet.Currency.id);
        onClose();
        setSelectedCurrency('');
      }
    }
  };

  const handleClose = () => {
    onClose();
    setSelectedCurrency('');
  };

  return (
    <CustomModalDialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      dialogTitleContent={t('claimAffiliate')}
      customModalDialog="deposit-modal-dialog"
    >
      <CommonStyleWrapper className="common-style-wrapper">
        <DepositWrapper className="deposit-wrapper" style={{ padding: '20px' }}>
          <Grid container spacing={1}>
            <Grid item us={12}>
              <Box className="text-box-wrap">
                <Box className="text-box">
                  <Typography variant="body1" className="para-text para-text-grey">
                    {t('selectCurrencyToClaim') || 'Select the currency you want to claim your earnings to:'}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item us={12}>
              <Box className="currency-dropdown-box">
                <Typography component="label" className="label-text">
                  {t('Currency') || 'Currency'}
                </Typography>
                <CurrencyDropdown
                  btnText={t('SelectCurrency') || 'Select Currency'}
                  menuItems={currencyOptions}
                  defaultSelected={currencyOptions.find((c) => c.value === selectedCurrency)}
                  onSelect={(option) => {
                    handleCurrencySelect(option);
                  }}
                />
              </Box>
            </Grid>

            {selectedCurrency && (
              <Grid item us={12}>
                <Box className="deposit-address-box" sx={{ mt: 1 }}>
                  <Typography component="label" className="label-text">
                    {t('ClaimAmount') || 'Claim Amount'}
                  </Typography>
                  {fetchCryptoAmountLoading ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', py: 1 }}>
                      <CircularProgress size={20} />
                      <Typography sx={{ ml: 1 }}>{t('Loading') || 'Loading...'}</Typography>
                    </Box>
                  ) : (
                    <Typography className="address-text">
                      {cryptoAmount?.cryptoAmount || '0'} {selectedCurrency}
                    </Typography>
                  )}
                </Box>
              </Grid>
            )}

            <Grid item us={12}>
              <Box className="currency-amount-btn-box">
                <CustomButton buttonType="secondary" onClick={handleClose} fullWidth>
                  {t('cancel') || 'Cancel'}
                </CustomButton>
                <CustomButton
                  buttonType="primary"
                  onClick={handleClaim}
                  disabled={!selectedCurrency || claimAffiliateEarningsLoading}
                  fullWidth
                >
                  {claimAffiliateEarningsLoading ? t('claiming') || 'Claiming...' : t('confirm') || 'Confirm'}
                </CustomButton>
              </Box>
            </Grid>
          </Grid>
        </DepositWrapper>
      </CommonStyleWrapper>
    </CustomModalDialog>
  );
};

export default ClaimEarningsModal;
