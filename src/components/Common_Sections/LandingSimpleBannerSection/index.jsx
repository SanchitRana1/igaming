import React from 'react';
import { Box, Typography } from '@mui/material';
import LandingSimpleBannerWrapper from './style';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const LandingSimpleBannerSection = (props) => {
  const {
    bgImgSrc,
    titleText,
    btnText,
    isButtonVisible = true,
    onClick,
    characterImgSrc,
    bgCircle,
    buttonType = 'primary',
  } = props;

  return (
    <LandingSimpleBannerWrapper className="landing-simple-banner-wrapper">
      <Box className="landing-simple-banner-section">
        <Box className="landing-simple-banner-wrap">
          <Box className="landing-simple-banner-box">
            <Box className="bg-img-box" sx={{ backgroundImage: `url(${bgImgSrc})` }} />
            <Box className="text-box">
              {titleText && (
                <Typography variant="h2" className="title-text">
                  {titleText}
                </Typography>
              )}
              {isButtonVisible && (
                <CustomButton onClick={onClick} buttonType={buttonType}>
                  {btnText}
                </CustomButton>
              )}
            </Box>

            {characterImgSrc && (
              <Box className="img-box">
                <img src={characterImgSrc} alt="Character" />
                <Box component="span" className="bg-circle" sx={{ background: `${bgCircle}` }} />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </LandingSimpleBannerWrapper>
  );
};

export default LandingSimpleBannerSection;
