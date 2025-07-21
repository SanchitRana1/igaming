import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import LandingSimpleBannerSection from '../../../../components/Common_Sections/LandingSimpleBannerSection';
import useAuthHooks from '../../../../components/layout/Header/hooks/useAuthHooks';
// import useVip from '../../hooks/useVip';

import vipPageTextContent from '../../constant';
import WelcomeBannerWrapper from './style';
import UserRankingCard from '../VIPRanking/UserRankingCard';

const WelcomeBanner = () => {
  const {
    characterImgSrc,
    bgImgSrc,
    titleText,
    paraText,
    btnText,
    // , customContent
  } = vipPageTextContent.welcomeBannerContent;
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { vipUserLoading } = useSelector((state) => state.vip);
  const bannerProps = isLoggedIn
    ? // ? { customContent } // If logged in, pass customContent
      { customContent: <UserRankingCard vipUserLoading={vipUserLoading} /> }
    : { titleText, paraText, btnText };
  const navigate = useNavigate();
  const { handleOpen } = useAuthHooks();

  return (
    <WelcomeBannerWrapper className="welcome-banner-wrapper">
      <Box className="welcome-banner-section">
        <Box className="welcome-banner-wrap">
          <LandingSimpleBannerSection
            characterImgSrc={characterImgSrc}
            bgImgSrc={bgImgSrc}
            buttonType="secondary"
            onClick={(e) => {
              if (!isLoggedIn) {
                e.preventDefault();
                handleOpen('Login');
              } else {
                navigate('/vip');
              }
            }}
            {...bannerProps}
          />
        </Box>
      </Box>
    </WelcomeBannerWrapper>
  );
};

export default WelcomeBanner;
