import React from 'react';
import './LandingSimpleBannerStyle.scss';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const LandingSimpleBannerSection = ({ bgImgSrc, titleText, btnText, characterImgSrc, bgCircle }) => {
  console.log();

  return (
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
            {btnText && <CustomButton buttonType="primary">{btnText}</CustomButton>}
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
  );
};

export default LandingSimpleBannerSection;
