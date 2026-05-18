import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, useTheme, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';
// import { isSportsbookEnabledForUser } from '@utils/sportsbookAccess';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import useSocialHooks from '../../../pages/Auth/components/SocialButtons/hooks/useSocialHooks';
import RankingProgressCard from '../../Common_UI/RankingProgressCard';
import LandingBannerWrapper from './style';
import { isSportsbookEnabledForUser } from '../../../helpers/sportsBookHelper';

const imgPath = '/assets/images/stock-images/';

const LandingBannerSection = (props) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const {
    handleMetaMaskLogin,
    handlePhantomLogin,
    handleGoogleLogin,
    // handleTwitchLogin,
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
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  const { userData } = useSelector((state) => state.profile);
  const { loginData } = useSelector((state) => state.auth);
  // || process.env.NODE_ENV;
  const [comingOpen, setComingOpen] = useState(false);
  const timerRef = useRef(null);
  const sportsEnabled = isSportsbookEnabledForUser(environment, userData || loginData, waitListUserName);

  const handleComingClick = (e) => {
    if (sportsEnabled) return;
    e.stopPropagation();
    e.preventDefault();
    setComingOpen(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setComingOpen(false), 2000);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <LandingBannerWrapper theme={theme} className="landing-banner-wrapper">
      <Box className="landing-banner-section">
        <Box className="landing-banner-wrap">
          <Box className="landing-banner-box">
            {/* Left Side Content */}
            {!isLoggedIn ? (
              <Box className="text-box">
                {titleText && (
                  <Typography variant="h1" className="title-text">
                    {titleText}
                  </Typography>
                )}

                {isButtonVisible && btnText && <CustomButton buttonType="primary">{btnText}</CustomButton>}

                {isButtonVisible && (
                  <Box className="social-signup-wrap">
                    <Typography component="span" className="label-text">
                      {t('SignUpWith')}
                    </Typography>

                    <Box className="social-signup-box">
                      <CustomButtonIcon buttonType="tertiary" onClick={handleGoogleLogin}>
                        <img src={`${imgPath}gmail-logo.webp`} alt="Google" />
                      </CustomButtonIcon>

                      {/* <CustomButtonIcon buttonType="tertiary" onClick={handleTwitchLogin}>
                        <img src={`${imgPath}twitch-logo.webp`} alt="Twitch" />
                      </CustomButtonIcon> */}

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
            ) : (
              <RankingProgressCard />
            )}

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
              {/* // commented_sports */}
              {!sportsEnabled ? (
                <Tooltip title={t('comingSoon')} arrow open={comingOpen} onClose={() => setComingOpen(false)}>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={handleComingClick}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleComingClick(e);
                      }
                    }}
                  >
                    <Box className="card" aria-disabled="true">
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
                  </span>
                </Tooltip>
              ) : (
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
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </LandingBannerWrapper>
  );
};

export default LandingBannerSection;
