import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LandingBannerSection from '@component/Common_Sections/LandingBannerSection';
// import VIPSection from '@component/Common_Sections/VIPSection';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '@utils/constants';
// import { isSportsbookEnabledForUser } from '@utils/sportsbookAccess';
import landingPageTextContent from './constant';
import useLandingHooks from './hooks/useLandingHooks';
import WinningListSliderSection from '../../components/Common_Sections/WinningListSliderSection';
import LandingBannerSliderSection from '../../components/Common_Sections/LandingBannerSliderSection';
import FeaturesSection from '../../components/Common_Sections/FeaturesSection';
import PayOptionsSection from '../../components/Common_Sections/PayOptionsSection';
import TransferVIPStatusSection from '../../components/Common_Sections/TransferVIPStatusSection';
// import LandingBannerSliderTextContent from '../../components/Common_Sections/LandingBannerSliderSection/constant';
// import BetsTableSection from '../Casino/BetsTableSection';
import { getQueryParam } from '../../helpers/helper';
import { getCasinoGamesStart } from '../../redux-saga/casino/allGames/allGames.redux';
import GamesSliderSection from '../../components/Common_Sections/GamesSliderSection';
import SportsbookGamesSliderSection from '../Sportsbook/Home/components/GamesSliderSection';
// import SportsSliderSection from '../../components/Common_Sections/SportsSliderSection';
// import LiveIcon from '../../assets/icons/Live';
import LandingWrapper from './style';
// import RealLifePrizesSection from '../../components/Common_Sections/RealLifePrizesSection';
// import { getTopLiveMatchesStart } from '../../redux-saga/sportsbook/matches/matches.redux';
import { setSelectedSport, getSportsStart } from '../../redux-saga/sportsbook/sport/sport.redux';
import sportsbookPageTabsTextContent from '../Sportsbook/Home/components/GamesTabContent/constant';
import CustomGameCard from '../../components/Common_UI/CustomGameCard';
import ThreeDotLoader from '../../components/layout/Loader/ThreeDotLoader';
import SetupGuideDrawer from '../../components/Common_Sections/SetupGuideDrawer';
import { isSportsbookEnabledForUser } from '../../helpers/sportsBookHelper';
import DepositModal from '../../components/Common_Sections/DepositModalSection';
// import PwaInstallPrompt from '../../components/PwaInstallPrompt';

const Landing = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const landingPageContent = landingPageTextContent(t);
  const {
    landingBannerContent,
    // vipContent
  } = landingPageContent;
  // const bannerSlider = LandingBannerSliderTextContent.landingSimpleBannerContent.content;
  const [openDepositModal, setOpenDepositModal] = useState(false);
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
  } = useLandingHooks(t, setOpenDepositModal);
  const dispatch = useDispatch();
  const { vipUser } = useSelector((state) => state.vip);
  const [btag] = useState(getQueryParam('btag'));
  const [cxd] = useState(getQueryParam('cxd'));

  const { loginData: userInfo } = useSelector((state) => state.auth);
  const { casinoGames } = useSelector((state) => state.casino.allGames);
  const { userData } = useSelector((state) => state.profile);
  // commented_sports
  const isNewUser = !!userData?.newUser;
  const { sports, loading: sportsLoading } = useSelector((state) => state.sportsbook.sport);
  const onSelectedSports = (info) => {
    if (location.pathname !== '/sportsbook') {
      location.pathname = '/sportsbook';
    }
    const selectedSport = sports?.find((sport) => sport.sportId === info?.sportId);

    if (selectedSport) {
      dispatch(setSelectedSport({ selectedSport: selectedSport.sportId }));
      navigate(`/sportsbook/${selectedSport.sportId}`);
    }
  };
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  const sportsEnabled = isSportsbookEnabledForUser(environment, userData || userInfo, waitListUserName);
  // ||process.env.NODE_ENV;

  const topSport =
    sports?.map((sport, index) => ({
      id: sport.sportId,
      gameCardContent: (
        <CustomGameCard
          gameImgSrc={sport?.imageUrl || '../../../public/assets/images/stock-images/default-game-img.webp'}
          gameRankNumber={index + 1}
          game={sport}
          onGamePlayRedirect={onSelectedSports}
        />
      ),
    })) || [];
  useEffect(() => {
    if ((btag || cxd) && !isLoggedIn) openSignUpPopup();
    // if (isLoggedIn) {
    //         console.log('Fetching VIP user data from Header component');

    //   dispatch(fetchVipUserStart());
    // }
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
    if (sportsEnabled && !sports?.length && !sportsLoading) {
      dispatch(getSportsStart());
    }

    // if(to){
    // dispatch(
    //   getTopLiveMatchesStart({
    //     page: 1,
    //     limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
    //   })
    // );
    // }
    //
  }, [userInfo?.id, dispatch, casinoGames?.count]);

  return (
    <LandingWrapper className="landing-wrapper">
      <SetupGuideDrawer />
      <Box className="landing-page-wrap">
        <Box className="landing-section">
          <Box className="landing-wrap">
            <LandingBannerSection
              titleText={landingBannerContent.titleText}
              // btnText={landingBannerContent.btnText}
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
              newUser={isNewUser}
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
            {/* <SportsSliderSection
              headingIcon={<LiveIcon />}
              headingText={t('Live Sports')}
              sports={landingPageTextContent.sportsMockData}
            /> */}

            {sportsEnabled ? (
              !sportsLoading ? (
                <SportsbookGamesSliderSection
                  {...sportsbookPageTabsTextContent(t).sportsbookLobbyGamesContent[0]}
                  gamesSlider={topSport}
                />
              ) : (
                <ThreeDotLoader />
              )
            ) : null}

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

            {/* <BetsTableSection /> */}
          </Box>
        </Box>
      </Box>
      <DepositModal open={openDepositModal} onClose={() => setOpenDepositModal(false)} claimingWelcomeBonus />
    </LandingWrapper>
  );
};

export default Landing;
