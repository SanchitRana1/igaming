import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
// import { motion } from "framer-motion";
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import LandingBannerWrapper from './style';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';

const imgPath = '/assets/images/stock-images/';

const LandingBannerSection = (props) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const {
    titleText,
    btnText,
    isButtonVisible = true,
    imgSrcCasino,
    casinoIcon,
    casinoText,
    imgSrcSports,
    sportsIcon,
    sportsText,
  } = props;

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
                <CustomButton
                  buttonType="primary"
                  // onClick={onClick}
                >
                  {btnText}
                </CustomButton>
              )}
              {isButtonVisible && (
                <Box className="social-signup-wrap">
                  <Typography component="span" className="label-text">
                    Sign up with
                  </Typography>

                  <Box className="social-signup-box">
                    <CustomButtonIcon buttonType="tertiary">
                      <img src={`${imgPath}gmail-logo.webp`} alt="Thumbnail" />
                    </CustomButtonIcon>
                    <CustomButtonIcon buttonType="tertiary">
                      <img src={`${imgPath}twitch-logo.webp`} alt="Thumbnail" />
                    </CustomButtonIcon>
                    <CustomButtonIcon buttonType="tertiary">
                      <img src={`${imgPath}metamask-logo.webp`} alt="Thumbnail" />
                    </CustomButtonIcon>
                    <CustomButtonIcon buttonType="tertiary">
                      <img src={`${imgPath}phantom-logo.webp`} alt="Thumbnail" />
                    </CustomButtonIcon>
                  </Box>
                </Box>
              )}
            </Box>

            <Box className="card-wrap">
              <Box
                className="card"
                // animate={{
                //   y: [5, -5, 5], boxShadow: [
                //     `${theme.spacing(0, 0.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.5)`,
                //     `${theme.spacing(0, 1.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.2)`,
                //     `${theme.spacing(0, 0.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.5)`
                //   ]
                // }}
                // transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <Box className="img-box">
                  <img src={imgSrcCasino} alt="Thumbnail" />
                </Box>
                <Box className="card-text-box" onClick={() => navigate('/casino')}>
                  {casinoIcon}
                  <Typography component="span" className="text">
                    {casinoText}
                  </Typography>
                </Box>
              </Box>

              <Box
                className="card"
                // animate={{
                //   y: [-5, 5, -5], boxShadow: [
                //     `${theme.spacing(0, 1.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.2)`,
                //     `${theme.spacing(0, 0.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.5)`,
                //     `${theme.spacing(0, 1.5, 1, 0)} rgba(${theme.palette.black.mainOpacity}, 0.2)`
                //   ]
                // }}
                // transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <Box className="img-box">
                  <img src={imgSrcSports} alt="Thumbnail" />
                </Box>
                <Box onClick={() => navigate('/sports')} className="card-text-box">
                  {sportsIcon}
                  <Typography component="span" className="text">
                    {sportsText}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </LandingBannerWrapper>
  );
};

export default LandingBannerSection;
