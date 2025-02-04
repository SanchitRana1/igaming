import React from 'react';
import { Box, Grid } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import useSocialHooks from './hooks/useSocialHooks';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import AuthFormWrapper from '../../style';

const SocialAuthButtons = () => {
  const { handleMetaMaskLogin, handlePhantomLogin, metamaskLoading, phantomLoading } = useSocialHooks();
  const { t } = useTranslation();
  const buttonsList = [
    {
      disabled: false,
      buttonTitle: t('google'),
      onClick: () => {},
      src: '../../../../public/assets/images/stock-images/gmail-logo.webp',
    },
    {
      disabled: false,
      buttonTitle: t('twitch'),
      onClick: () => {},
      src: '../../../../public/assets/images/stock-images/twitch-logo.webp',
    },
    {
      disabled: metamaskLoading,
      buttonTitle: t('metamask'),
      onClick: handleMetaMaskLogin,
      src: '../../../../public/assets/images/stock-images/metamask-logo.webp',
    },
    {
      disabled: phantomLoading,
      buttonTitle: t('phantom'),
      onClick: handlePhantomLogin,
      src: '../../../../public/assets/images/stock-images/phantom-logo.webp',
    },
  ];

  return (
    <AuthFormWrapper>
      <Box className="social-auth-buttons-box">
        <Grid container spacing={1}>
          {buttonsList?.map((buttons) => (
            <Grid item xs={6} key={uuidv4()}>
              <CustomButton
                buttonType="tertiary"
                fullWidth
                startIcon={<img src={buttons?.src} alt="Icon" />}
                onClick={buttons?.onClick}
                disabled={buttons?.disabled}
              >
                {buttons?.disabled ? <ThreeDotLoader /> : buttons?.buttonTitle}
              </CustomButton>
            </Grid>
          ))}
        </Grid>
      </Box>
    </AuthFormWrapper>
  );
};

export default SocialAuthButtons;
