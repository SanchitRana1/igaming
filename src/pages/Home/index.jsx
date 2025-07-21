import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import LandingBannerSection from '@component/Common_Sections/LandingBannerSection';
import VIPSection from '@component/Common_Sections/VIPSection';
import landingPageTextContent from './constant';
import useLandingHooks from './hooks/useLandingHooks';
import LandingWrapper from './style';
import WinningListSliderSection from '../../components/Common_Sections/WinningListSliderSection';
import LandingBannerSliderSection from '../../components/Common_Sections/LandingBannerSliderSection';
// import LandingBannerSliderTextContent from '../../components/Common_Sections/LandingBannerSliderSection/constant';
import BetsTableSection from '../Casino/BetsTableSection';
import CasinoHomeWrapper from '../Casino/Home/style';
import { fetchVipUserStart } from '../../redux-saga/vip/vip.redux';
import { getQueryParam } from '../../helpers/helper';

const Landing = () => {
  const { landingBannerContent, vipContent } = landingPageTextContent;
  // const bannerSlider = LandingBannerSliderTextContent.landingSimpleBannerContent.content;
  const { openSignUpPopup, isLoggedIn, homeBanner, homeBottomBanner, handleRedirectUrl } = useLandingHooks();
  const dispatch = useDispatch();
  const { vipUser } = useSelector((state) => state.vip);
  const [btag] = useState(getQueryParam('btag'));
  useEffect(() => {
    if (btag && !isLoggedIn) openSignUpPopup();
    if (isLoggedIn && !vipUser) {
      dispatch(fetchVipUserStart());
    }
  }, [btag, isLoggedIn, vipUser]);

  return (
    <>
      <LandingWrapper>
        <Box className="landing-page-wrap">
          <Box className="landing-section">
            <Box className="landing-wrap">
              <LandingBannerSection
                titleText={landingBannerContent.titleText}
                btnText={landingBannerContent.btnText}
                imgSrcCasino={landingBannerContent.imgSrcCasino}
                casinoIcon={landingBannerContent.casinoIcon}
                casinoText={landingBannerContent.casinoText}
                imgSrcSports={landingBannerContent.imgSrcSports}
                sportsIcon={landingBannerContent.sportsIcon}
                sportsText={landingBannerContent.sportsText}
                onClick={openSignUpPopup}
                isButtonVisible={!isLoggedIn}
              />

              <LandingBannerSliderSection
                bannerSlider={homeBanner}
                handleRedirectUrl={handleRedirectUrl}
                isLoggedIn={isLoggedIn}
                sx={{ marginTop: '0 !important' }}
              />

              {/* <LandingSimpleBannerSection
              titleText={landingSimpleBannerContent.content[0].titleText}
              btnText={landingSimpleBannerContent.content[0].btnText}
              characterImgSrc={landingSimpleBannerContent.content[0].characterImgSrc}
              bgCircle={landingSimpleBannerContent.content[0].bgCircle}
              bgImgSrc={landingSimpleBannerContent.content[0].bgImgSrc}
              onClick={openSignUpPopup}
              isButtonVisible={!isLoggedIn}
              buttonType="secondary"
              sx={{ marginTop: '0 !important' }}
            /> */}

              {/* <PromoBannerSection cardContent={promoBannerTextContent.casinoPromoBannerContent.cardContent} /> */}

              <WinningListSliderSection />

              <VIPSection titleText={vipContent.content[0].titleText} cardContent={vipContent.content[0].cardContent} />

              <LandingBannerSliderSection
                bannerSlider={homeBottomBanner}
                handleRedirectUrl={handleRedirectUrl}
                isLoggedIn={isLoggedIn}
                sx={{ marginTop: '0 !important' }}
              />

              {/* <LandingSimpleBannerSection
                titleText={landingSimpleBannerContent.content[1].titleText}
                btnText={landingSimpleBannerContent.content[1].btnText}
                characterImgSrc={landingSimpleBannerContent.content[1].characterImgSrc}
                bgCircle={landingSimpleBannerContent.content[1].bgCircle}
                bgImgSrc={landingSimpleBannerContent.content[1].bgImgSrc}
                onClick={openSignUpPopup}
                isButtonVisible={!isLoggedIn}
                buttonType="primary"
              /> */}

              <VIPSection
                vipSectionRow
                titleText={vipContent.content[1].titleText}
                paraText={vipContent.content[1].paraText}
                btnText={vipContent.content[1].btnText}
                cardContent={vipContent.content[1].cardContent}
              />
            </Box>
          </Box>
        </Box>
      </LandingWrapper>
      <CasinoHomeWrapper>
        <Box className="casino-home-page-wrap">
          <Box className="casino-home-section">
            <Box className="casino-home-wrap">
              <BetsTableSection />
            </Box>
          </Box>
        </Box>
      </CasinoHomeWrapper>
    </>
  );
};

export default Landing;
