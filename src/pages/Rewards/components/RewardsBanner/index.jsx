import React, { useState } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
// import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { getLocalizedImageSrc, useImageWithFallback } from '@helpers/helper';
import DepositModal from '../../../../components/Common_Sections/DepositModalSection';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { setOpenAuthPopup, setModalContent } from '../../../../redux-saga/auth/auth.redux';
import RewardsBannerWrapper from './style';

const RewardsBanner = () => {
  // const { t } = useTranslation();
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const bgImgSrc = useImageWithFallback(
    getLocalizedImageSrc(
      isMobileScreen
        ? '/assets/images/stock-images/new-mobile-rewards-banner-img.webp'
        : '/assets/images/stock-images/new-rewards-banner-img.webp'
    )
  );
  const isLoggedIn = useSelector((state) => state.auth?.isLoggedIn);
  const [openDepositModal, setOpenDepositModal] = useState(false);
  const dispatch = useDispatch();

  const handleButtonClick = () => {
    if (isLoggedIn) {
      setOpenDepositModal(true);
    } else {
      dispatch(setModalContent('Login'));
      dispatch(setOpenAuthPopup(true));
    }
  };

  return (
    <RewardsBannerWrapper className="rewards-banner-wrapper">
      <Box className="rewards-banner-section" onClick={handleButtonClick}>
        <Box className="rewards-banner-wrap">
          <Box className="rewards-banner-box">
            <Box className="bg-img-box" sx={{ backgroundImage: `url(${bgImgSrc})` }} />
            {/* <Box className="text-box">
              <Typography variant="h2" className="title-text">
                {t('rewardsAndBonuses')}
              </Typography>
              {isMobileScreen ? null : (
                <Typography component="p" className="para-text">
                  {t('rewardsBannerDescription')}
                </Typography>
              )}
              <CustomButton buttonType="primary" onClick={handleButtonClick}>
                {isLoggedIn ? t('depositNow') : t('joinNow')}
              </CustomButton>
              <DepositModal open={openDepositModal} onClose={() => setOpenDepositModal(false)} />
            </Box> */}
          </Box>
        </Box>
      </Box>
      <DepositModal open={openDepositModal} onClose={() => setOpenDepositModal(false)} />
    </RewardsBannerWrapper>
  );
};

export default RewardsBanner;
