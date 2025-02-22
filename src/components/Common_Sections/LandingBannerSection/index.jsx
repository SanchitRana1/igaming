import React from 'react';
import './LandingBannerStyle.scss';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const LandingBannerSection = (props) => {
  const { titleText, btnText, isButtonVisible = true, imgSrcA, imgSrcB, onClick } = props;

  return (
    <Box className="landing-banner-section">
      <Box className="landing-banner-wrap">
        <Box className="landing-banner-box">
          <Box className="text-box">
            {titleText && (
              <Typography variant="h1" className="title-text">
                {titleText}
              </Typography>
            )}
            {isButtonVisible && (
              <CustomButton onClick={onClick} buttonType="primary">
                {btnText}
              </CustomButton>
            )}
          </Box>

          <Box className="img-wrap">
            <Box className="img-box">
              <img src={imgSrcA} alt="Thumbnail" />
            </Box>

            <Box className="img-box">
              <img src={imgSrcB} alt="Thumbnail" />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LandingBannerSection;
