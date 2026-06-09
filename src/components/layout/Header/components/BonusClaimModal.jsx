import React, { useEffect, useCallback, useState } from 'react';
import { Typography, Box, FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import InfoIcon from '@assets/icons/Info';
import { getUpdateNotificationStart } from '@reduxSaga/notifications/notifications.redux';
import { setDefaultCurrencyStart, updateActiveWallet, updateWalletBalance } from '@reduxSaga/user/user.redux';
import { setLocalStorage } from '@utils/storage';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { BonusClaimModalWrapper } from '../style';
import { updateProfileStart } from '../../../../redux-saga/profile/profile.redux';

const BrandLogo = '/assets/images/stock-images/brand-logo-white.webp';
const MoneyImg = '/assets/images/stock-images/earnings-claimed-money-img.webp';

const BonusClaimModal = ({ open = false, setOpen, data, onDepositClick }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userWallets } = useSelector((state) => state.user);
  const { isUpdateProfileLoader } = useSelector((state) => state.profile || {});

  const isPending = data?.type === 'CASH_BONUS_PENDING';
  const currentLang = i18n.resolvedLanguage || i18n.language || 'en';
  const messageData =
    data?.messages?.[currentLang] ||
    data?.payload?.messages?.[currentLang] ||
    data?.messages?.en ||
    data?.payload?.messages?.en;

  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const handleUpdateProfileCurrency = () => {
    if (!selectedCurrency) return;
    dispatch(
      updateProfileStart({
        currencyCode: selectedCurrency,
        noMsg: true,
      })
    );
  };
  const titleText = messageData?.title || data?.title || (isPending ? t('cashBonusPending') : t('cashBonusClaimed'));
  const descriptionText =
    messageData?.description ||
    data?.description ||
    (isPending ? t('cashBonusPendingDesc', { amount: data?.payload?.minDepositAmount || 10 }) : '');

  const updateNotificationRead = useCallback(() => {
    if (!data?.id) return;
    dispatch(
      getUpdateNotificationStart({
        notificationId: data?.id,
        isRead: true,
      })
    );
  }, [dispatch, data?.id]);

  const handleClose = () => {
    updateNotificationRead();
    if (!isPending) {
      handleUpdateProfileCurrency();
    }
    setOpen(false);
  };

  const handleStartPlaying = () => {
    updateNotificationRead();
    if (isPending) {
      if (onDepositClick) {
        onDepositClick();
      }
    } else {
      handleUpdateProfileCurrency();
      navigate('/casino');
    }
    setOpen(false);
  };

  const handleCombineBonusWallet = useCallback(() => {
    const bonusWalletData = userWallets?.find(
      (wallet) => (wallet?.Currency?.code || wallet?.currencyCode || '').toUpperCase() === 'BONUS'
    );

    if (!bonusWalletData) return;

    dispatch(
      setDefaultCurrencyStart({
        isFiat: false,
        currencyId: bonusWalletData?.Currency?.id,
        toggleModal: false,
      })
    );

    dispatch(updateWalletBalance(Number(bonusWalletData?.amount).toFixed(9)));

    setLocalStorage('currency', bonusWalletData);
    setLocalStorage('activeWallet', bonusWalletData);

    dispatch(updateActiveWallet(bonusWalletData));
  }, [dispatch, userWallets]);

  useEffect(() => {
    if (!open) return;
    if (data && !isPending) {
      handleCombineBonusWallet();
    }
  }, [open, data, isPending, handleCombineBonusWallet]);

  return (
    <CustomModalDialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent={
        <Box className="brand-logo-box">
          <img src={BrandLogo} alt="Brand Logo" />
        </Box>
      }
      customModalDialog="bonusclaim-modal-dialog"
    >
      <BonusClaimModalWrapper>
        <Box className="bonus-claim-wrap">
          <Box className="bonus-claim-box">
            <Box className="bonus-claim-banner-wrap">
              <Box className="bonus-claim-banner-box">
                <img src={MoneyImg} alt="Bonus" />
              </Box>
            </Box>

            <Box className="title-text-box">
              <Typography variant="h6" className="title-text">
                {titleText}
              </Typography>
              {isPending && descriptionText && (
                <Typography
                  sx={{
                    mt: 1.5,
                    color: 'regentGray.main',
                    fontSize: '0.875rem',
                    fontWeight: 400,
                    lineHeight: 1.4,
                    textAlign: 'center',
                  }}
                >
                  {descriptionText}
                </Typography>
              )}
            </Box>

            <Box className="bonus-amount-box">
              <Box className="amount-item">
                <Typography className="label">{t('bonusAmount')}</Typography>
                <Box className="value-row">
                  {t('bonusValue')} <span className="value">${data?.payload?.amount || 5} Bonus</span>
                </Box>
              </Box>
              <Box className="amount-item" sx={{ textAlign: 'right' }}>
                <Box className="value-row" sx={{ justifyContent: 'flex-end', marginTop: 'auto' }}>
                  {t('currencyType')} <span className="value">{data?.payload?.currencyCode || 'Bonus'}</span>
                </Box>
              </Box>
            </Box>

            <Box className="rollover-requirement-box">
              <Typography className="rollover-title">{t('rolloverRequirement')}</Typography>
              <Box className="requirement-grid">
                <Box className="requirement-item">
                  <Typography className="item-label">{t('bonus')}</Typography>
                  <Typography className="item-value">${data?.payload?.amount || 5}</Typography>
                </Box>
                <Box className="requirement-item">
                  <Typography className="item-label">{t('rollover')}</Typography>
                  <Typography className="item-value">{data?.payload?.rollover || 15}x</Typography>
                </Box>
                <Box className="requirement-item">
                  <Typography className="item-label">
                    {isPending ? t('requiredDeposit') : t('requiredWagering')}
                  </Typography>
                  <Typography className="item-value">
                    ${isPending ? data?.payload?.minDepositAmount || 0 : data?.payload?.amountToWager || 0}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {isPending && (
              <Box className="info-text-row">
                <InfoIcon />
                <Typography variant="body2">
                  {t('makeMinDepositToActivateBonus', {
                    amount: data?.payload?.minDepositAmount || 10,
                  })}
                </Typography>
              </Box>
            )}
            {!isPending && (
              <Box className="currency-select-box">
                <Typography component="span" className="label-text">
                  {t('chooseCurrencyForBonuses') || 'Claim Bonus Currency'}
                </Typography>
                <FormControl>
                  <RadioGroup
                    row
                    value={selectedCurrency || 'USD'}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                    name="welcome-bonus-currency"
                  >
                    <FormControlLabel value="USD" control={<Radio />} label="USD" disabled={isUpdateProfileLoader} />
                    <FormControlLabel value="USDT" control={<Radio />} label="USDT" disabled={isUpdateProfileLoader} />
                  </RadioGroup>
                </FormControl>
              </Box>
            )}

            <Box className="btn-box">
              <CustomButton fullWidth buttonType="primary" onClick={handleStartPlaying}>
                {isPending ? t('completeDeposit') : t('startPlaying')}
              </CustomButton>
            </Box>

            <Box className="terms-link-box">
              <Typography className="terms-link">{t('termsAndConditions')}</Typography>
            </Box>
          </Box>
        </Box>
      </BonusClaimModalWrapper>
    </CustomModalDialog>
  );
};

export default BonusClaimModal;
