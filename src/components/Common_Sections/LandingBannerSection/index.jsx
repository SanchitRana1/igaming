import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import LandingBannerWrapper from './style';
import useSocialHooks from '../../../pages/Auth/components/SocialButtons/hooks/useSocialHooks';

const imgPath = '/assets/images/stock-images/';
const LandingBannerSection = (props) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const {
    handleMetaMaskLogin,
    handlePhantomLogin,
    handleGoogleLogin,
    handleTwitchLogin,
    metamaskLoading,
    phantomLoading,
  } = useSocialHooks({ login: false });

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
            {/* Left Side Content */}
            <Box className="text-box">
              {titleText && (
                <Typography variant="h1" className="title-text">
                  {titleText}
                </Typography>
              )}

              {isButtonVisible && <CustomButton buttonType="primary">{btnText}</CustomButton>}

              {isButtonVisible && (
                <Box className="social-signup-wrap">
                  <Typography component="span" className="label-text">
                    {t('SignUpWith')}
                  </Typography>

                  <Box className="social-signup-box">
                    <CustomButtonIcon buttonType="tertiary" onClick={handleGoogleLogin}>
                      <img src={`${imgPath}gmail-logo.webp`} alt="Google" />
                    </CustomButtonIcon>

                    <CustomButtonIcon buttonType="tertiary" onClick={handleTwitchLogin}>
                      <img src={`${imgPath}twitch-logo.webp`} alt="Twitch" />
                    </CustomButtonIcon>

                    <CustomButtonIcon buttonType="tertiary" disabled={metamaskLoading} onClick={handleMetaMaskLogin}>
                      <img src={`${imgPath}metamask-logo.webp`} alt="MetaMask" />
                    </CustomButtonIcon>

                    <CustomButtonIcon buttonType="tertiary" disabled={phantomLoading} onClick={handlePhantomLogin}>
                      <img src={`${imgPath}phantom-logo.webp`} alt="Phantom" />
                    </CustomButtonIcon>
                  </Box>
                </Box>
              )}
            </Box>

            {/* Right Side Cards */}
            <Box className="card-wrap">
              {/* Casino Card */}
              <Box className="card" onClick={() => navigate('/casino')}>
                <Box className="img-box">
                  <img src={imgSrcCasino} alt="Casino" />
                </Box>
                <Box className="card-text-box">
                  {casinoIcon}
                  <Typography component="span" className="text">
                    {casinoText}
                  </Typography>
                </Box>
              </Box>

              {/* Sports Card */}
              <Box className="card" onClick={() => navigate('/sportsbook')}>
                <Box className="img-box">
                  <img src={imgSrcSports} alt="Sports" />
                </Box>
                <Box className="card-text-box">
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
