import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { motion } from "framer-motion";
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import LandingBannerWrapper from './style';

const LandingBannerSection = (props) => {
  const theme = useTheme();
  const { titleText, btnText, isButtonVisible = true, imgSrcA, imgSrcB, onClick } = props;

  return (
    <LandingBannerWrapper theme={theme} className="landing-banner-wrapper">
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
              <motion.div
                className="img-box"
                animate={{
                  y: [10, -10, 10], boxShadow: [
                    `${theme.spacing(0, 0.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.5)`,
                    `${theme.spacing(0, 1.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.2)`,
                    `${theme.spacing(0, 0.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.5)`
                  ]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <img src={imgSrcA} alt="Thumbnail" />
              </motion.div>

              <motion.div
                className="img-box"
                animate={{
                  y: [-10, 10, -10], boxShadow: [
                    `${theme.spacing(0, 1.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.2)`,
                    `${theme.spacing(0, 0.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.5)`,
                    `${theme.spacing(0, 1.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.2)`
                  ]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <img src={imgSrcB} alt="Thumbnail" />
              </motion.div>
            </Box>
          </Box>
        </Box>
      </Box>
    </LandingBannerWrapper>
  );
};

export default LandingBannerSection;
