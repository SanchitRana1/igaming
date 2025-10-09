import React from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import RewardsBannerWrapper from './style';

const RewardsBanner = () => {
  const { t } = useTranslation();
  const bgImgSrc = '/assets/images/stock-images/rewards-banner-img.webp';
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <RewardsBannerWrapper className="rewards-banner-wrapper">
      <Box className="rewards-banner-section">
        <Box className="rewards-banner-wrap">
          <Box className="rewards-banner-box">
            <Box className="bg-img-box" sx={{ backgroundImage: `url(${bgImgSrc})` }} />
            <Box className="text-box">
              <Typography variant="h2" className="title-text">
                {t('rewardsAndBonuses')}
              </Typography>
              {isMobileScreen ? null : (
                <Typography component="p" className="para-text">
                  {t('rewardsBannerDescription')}
                </Typography>
              )}
              <CustomButton buttonType="primary">{t('joinNow')}</CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </RewardsBannerWrapper>
  );
};

export default RewardsBanner;
