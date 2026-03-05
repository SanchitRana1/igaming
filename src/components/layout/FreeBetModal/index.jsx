import React from 'react';
import { Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import InfoIcon from '../../../assets/icons/Info';
import FreeBetModalWrapper from './style';
import { getUpdateNotificationStart } from '../../../redux-saga/notifications/notifications.redux';

const FreeBetModal = ({ open, setOpen, onDepositClick, data }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleClose = () => {
    //  mark it read immediately so redux updates
    dispatch(
      getUpdateNotificationStart({
        notificationId: data?.id,
        // notificationId:"19183",
        isRead: true,
      })
    );
    // console.log('Closed with value:', value);
    setOpen(false);
  };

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
                <img src="/assets/images/stock-images/free-bet-banner-character-img.webp" alt="Icon" />
              </Box>
            </Box>

            <Box className="text-box">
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
                  {data?.description || t('freeBetActivationRequirementDetail', { amount: '$' })}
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

            <Box className="bottom-text-box">
              <div href="/" className="link-text">
                {t('termsAndConditions')}
              </div>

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
