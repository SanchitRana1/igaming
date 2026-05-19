import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import InfoIcon from '../../../assets/icons/Info';
import FreeBetModalWrapper from './style';
import { getUpdateNotificationStart } from '../../../redux-saga/notifications/notifications.redux';
import TermsAndConditionsSection from '../../../pages/Promotions/components/TermsAndConditionsSection';
import getFreeBetTermsContent from './constants';
import { setDefaultCurrencyStart, updateActiveWallet, updateWalletBalance } from '../../../redux-saga/user/user.redux';
import { setLocalStorage } from '../../../utils/storage';

const imgPath = '/assets/images/stock-images/';

const FreeBetModal = ({ open, setOpen, onDepositClick, data }) => {
  const { t } = useTranslation();
  // Extract amount from description if amount field is null
  const minimumDepositAmount = data?.amount || data?.description?.match(/\$\s*[\d.]+/)?.[0] || '$10';
  const freeBetTermsContent = getFreeBetTermsContent(t, minimumDepositAmount);
  const dispatch = useDispatch();
  const { userWallets } = useSelector((state) => state.user);
  const handleClose = () => {
    dispatch(
      getUpdateNotificationStart({
        notificationId: data?.id,
        isRead: true,
      })
    );
    setOpen(false);
  };
  const terms = [
    {
      id: data?.id || 'freebet-terms',
      title: t('termsAndConditions'),
      content: freeBetTermsContent,
    },
  ];

  const handleCombineBonusWallet = () => {
    const bonusWalletData = userWallets?.find(
      (wallet) => (wallet?.Currency?.code || wallet?.currencyCode || '').toUpperCase() === 'FREE_BET'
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
  };

  useEffect(() => {
    if (!open) return;

    handleCombineBonusWallet();
  }, [open, userWallets]);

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
      customModalDialog="bet-details-modal-dialog"
    >
      <FreeBetModalWrapper>
        <Box className="free-bet-wrap">
          <Box className="free-bet-box">
            <Box className="banner-wrap">
              <Box className="banner-box">
                <img src={`${imgPath}free-bet-banner-character-img.webp`} alt="Icon" />
              </Box>
            </Box>

            <Box className="title-text-box">
              <Typography variant="h6" className="title-text">
                {t('freeBetTitle')}
              </Typography>
              <Typography variant="body1" className="para-text">
                {t('freeBetDescription')}
              </Typography>
            </Box>

            <Box className="list-text-wrap">
              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  {t('freeBetAmountLabel')}
                </Typography>
                <Typography component="span" className="detail-text">
                  {t('freeBetAmountValue')}
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  {t('freeBetActivationRequirementLabel')}
                </Typography>
                <Typography component="span" className="detail-text">
                  {data?.description || t('freeBetActivationRequirementDetail', { amount: minimumDepositAmount })}
                  {/* {t('freeBetActivationRequirementDetail', { amount: '$' })} */}
                </Typography>
              </Box>
            </Box>

            <Box className="btn-box">
              <CustomButton
                fullWidth
                buttonType="primary"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClose();
                  onDepositClick(e);
                }}
              >
                {t('goToWallet')}
              </CustomButton>
            </Box>

            <TermsAndConditionsSection termsData={terms} noMargin />

            <Box className="bottom-text-box">
              {/* <div className="link-text" onClick={() => setShowTerms((prev) => !prev)}>
                {t('termsAndConditions')}
              </div> */}

              <Typography variant="body1" className="info-text">
                <InfoIcon />
                {t('freeBetInfoText')}
              </Typography>
            </Box>
          </Box>
        </Box>
      </FreeBetModalWrapper>
    </CustomModalDialog>
  );
};

export default FreeBetModal;
