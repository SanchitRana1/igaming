import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import LandingBannerSection from '@component/Common_Sections/LandingBannerSection';
// import VIPSection from '@component/Common_Sections/VIPSection';
import { useTranslation } from 'react-i18next';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '@utils/constants';
import landingPageTextContent from './constant';
import useLandingHooks from './hooks/useLandingHooks';
import WinningListSliderSection from '../../components/Common_Sections/WinningListSliderSection';
import LandingBannerSliderSection from '../../components/Common_Sections/LandingBannerSliderSection';
import FeaturesSection from '../../components/Common_Sections/FeaturesSection';
import PayOptionsSection from '../../components/Common_Sections/PayOptionsSection';
import TransferVIPStatusSection from '../../components/Common_Sections/TransferVIPStatusSection';
// import LandingBannerSliderTextContent from '../../components/Common_Sections/LandingBannerSliderSection/constant';
import BetsTableSection from '../Casino/BetsTableSection';
import { fetchVipUserStart } from '../../redux-saga/vip/vip.redux';
import { getQueryParam } from '../../helpers/helper';
import { getCasinoGamesStart } from '../../redux-saga/casino/allGames/allGames.redux';
import GamesSliderSection from '../../components/Common_Sections/GamesSliderSection';
import SportsSliderSection from '../../components/Common_Sections/SportsSliderSection';
import LiveIcon from '../../assets/icons/Live';
import LandingWrapper from './style';
// import RealLifePrizesSection from '../../components/Common_Sections/RealLifePrizesSection';
import { getTopLiveMatchesStart } from '../../redux-saga/sportsbook/matches/matches.redux';

const Landing = () => {
  const { t } = useTranslation();
  const {
    landingBannerContent,
    // vipContent
  } = landingPageTextContent;
  // const bannerSlider = LandingBannerSliderTextContent.landingSimpleBannerContent.content;
  const {
    openSignUpPopup,
    isLoggedIn,
    homeBanner,
    // homeBottomBanner,
    handleRedirectUrl,
    homeGames,
    handleFavouriteGame,
    onGamePlayRedirect,
    loading,
  } = useLandingHooks(t);
  const dispatch = useDispatch();
  const { vipUser } = useSelector((state) => state.vip);
  const [btag] = useState(getQueryParam('btag'));
  const [cxd] = useState(getQueryParam('cxd'));

  const { loginData: userInfo } = useSelector((state) => state.auth);
  const { casinoGames } = useSelector((state) => state.casino.allGames);
  useEffect(() => {
    if ((btag || cxd) && !isLoggedIn) openSignUpPopup();
    if (isLoggedIn) {
      dispatch(fetchVipUserStart());
    }
  }, [btag, cxd, isLoggedIn, vipUser?.progress]);

  useEffect(() => {
    if (!casinoGames) {
      dispatch(
        getCasinoGamesStart({
          userId: userInfo?.id,
          pageNo: 1,
          limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
        })
      );
    }
    // if(to){
    dispatch(
      getTopLiveMatchesStart({
        page: 1,
        limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
      })
    );
    // }
  }, [userInfo?.id, dispatch, casinoGames?.count]);

  return (
    <LandingWrapper className="landing-wrapper">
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
              loading={loading}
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

            {/* <RealLifePrizesSection /> */}

            {/* Betski Originals */}
            <GamesSliderSection
              key={homeGames?.[0]}
              games={homeGames?.[0]}
              categoryId={Number(homeGames?.[0]?.gameCategoryId)}
              handleFavouriteGame={handleFavouriteGame}
              onGamePlayRedirect={onGamePlayRedirect}
              isLoggedIn={isLoggedIn}
            />

            <FeaturesSection />

            {/* {homeGames.map((games, index) => (
              <GamesSliderSection
                key={index}
                games={games}
                categoryId={Number(games?.gameCategoryId)}
                handleFavouriteGame={handleFavouriteGame}
                onGamePlayRedirect={onGamePlayRedirect}
                isLoggedIn={isLoggedIn}
              />
            ))} */}

            {/* Live Casino */}
            <GamesSliderSection
              key={homeGames?.[1]}
              games={homeGames?.[1]}
              categoryId={Number(homeGames?.[1]?.gameCategoryId)}
              handleFavouriteGame={handleFavouriteGame}
              onGamePlayRedirect={onGamePlayRedirect}
              isLoggedIn={isLoggedIn}
            />

            {/* Live Sports */}
            <SportsSliderSection
              headingIcon={<LiveIcon />}
              headingText={t('Live Sports')}
              sports={landingPageTextContent.sportsMockData}
            />

            <TransferVIPStatusSection />

            <PayOptionsSection />

            {/* <GamesSliderSection   
            // key={index}
            games={categoriesGames}
            categoryId={Number(categoriesGames?.gameCategoryId)}
            handleFavouriteGame={handleFavouriteGame}
            onGamePlayRedirect={onGamePlayRedirect}
            isLoggedIn={isLoggedIn}
            /> */}

            {/* <VIPSection titleText={vipContent.content[0].titleText} cardContent={vipContent.content[0].cardContent} /> */}

            {/* <LandingBannerSliderSection
              bannerSlider={homeBottomBanner}
              handleRedirectUrl={handleRedirectUrl}
              isLoggedIn={isLoggedIn}
              sx={{ marginTop: '0 !important' }}
            /> */}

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

            {/* <VIPSection
              vipSectionRow
              titleText={vipContent.content[1].titleText}
              paraText={vipContent.content[1].paraText}
              btnText={vipContent.content[1].btnText}
              cardContent={vipContent.content[1].cardContent}
            /> */}

            <BetsTableSection />
          </Box>
        </Box>
      </Box>
    </LandingWrapper>
  );
};

export default Landing;
