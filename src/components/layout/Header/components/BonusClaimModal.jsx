import React, { useEffect, useCallback } from 'react';
import { Typography, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import InfoIcon from '@assets/icons/Info';
import { getUpdateNotificationStart } from '@reduxSaga/notifications/notifications.redux';
import { setDefaultCurrencyStart, updateActiveWallet, updateWalletBalance } from '@reduxSaga/user/user.redux';
import { setLocalStorage } from '@utils/storage';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { BonusClaimModalWrapper } from '../style';

const BrandLogo = '/assets/images/stock-images/brand-logo-white.webp';
const MoneyImg = '/assets/images/stock-images/earnings-claimed-money-img.webp';

const BonusClaimModal = ({ open = false, setOpen, data }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userWallets } = useSelector((state) => state.user);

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
    setOpen(false);
  };

  const handleStartPlaying = () => {
    updateNotificationRead();
    navigate('/casino');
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
    if (data) {
      handleCombineBonusWallet();
    }
  }, [open, data, handleCombineBonusWallet]);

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
                {data?.title || t('Cash Bonus Claimed')}
              </Typography>
            </Box>

            <Box className="bonus-amount-box">
              <Box className="amount-item">
                <Typography className="label">{t('Bonus Amount')}</Typography>
                <Box className="value-row">
                  {t('Bonus value:')} <span className="value">${data?.payload?.amount || 5} Bonus</span>
                </Box>
              </Box>
              <Box className="amount-item" sx={{ textAlign: 'right' }}>
                <Box className="value-row" sx={{ justifyContent: 'flex-end', marginTop: 'auto' }}>
                  {t('Currency type:')} <span className="value">{data?.payload?.currencyCode || 'Bonus'}</span>
                </Box>
              </Box>
            </Box>

            <Box className="rollover-requirement-box">
              <Typography className="rollover-title">{t('Rollover Requirement')}</Typography>
              <Box className="requirement-grid">
                <Box className="requirement-item">
                  <Typography className="item-label">{t('Bonus')}</Typography>
                  <Typography className="item-value">${data?.payload?.amount || 5}</Typography>
                </Box>
                <Box className="requirement-item">
                  <Typography className="item-label">{t('Rollover')}</Typography>
                  <Typography className="item-value">{data?.payload?.rollover || 15}x</Typography>
                </Box>
                <Box className="requirement-item">
                  <Typography className="item-label">{t('Required Wagering')}</Typography>
                  <Typography className="item-value">${data?.payload?.amountToWager || 0}</Typography>
                </Box>
              </Box>
            </Box>

            <Box className="btn-box">
              <CustomButton fullWidth buttonType="primary" onClick={handleStartPlaying}>
                {t('Start Playing')}
              </CustomButton>
            </Box>

            <Box className="terms-link-box">
              <Typography className="terms-link">{t('Terms & conditions')}</Typography>
            </Box>
          </Box>
        </Box>
      </BonusClaimModalWrapper>
    </CustomModalDialog>
  );
};

export default BonusClaimModal;
