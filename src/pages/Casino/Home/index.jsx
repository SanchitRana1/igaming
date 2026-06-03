import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme, Box, useMediaQuery } from '@mui/material';
import PromoBannerSection from '@component/Common_Sections/PromoBannerSection';
import CustomSearchField from '@component/Common_UI/CustomSearchField';
import ProvidersSliderSection from '@component/Common_Sections/ProvidersSliderSection';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import { toggleSignUpModal } from '@reduxSaga/UI/UI.redux';
import HomeIcon from '@assets/icons/Home';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '@utils/constants';
import { useTranslation } from 'react-i18next';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import { addToFavGamesStart, getCasinoGamesStart } from '@reduxSaga/casino/allGames/allGames.redux';
import categoryIcons from '@page/ViewAll/constant';
import { formatName } from '@helpers/helper';
import GameShowsTabContent from './components/GamesTabContent/GameShowsTabContent';
import CasinoHomeWrapper from './style';
import promoBannerTextContent from '../../../components/Common_Sections/PromoBannerSection/constant';
// import BetsTableSection from '../BetsTableSection';
import DataNotFound from '../../../components/Common_UI/DataNotFound/DataNotFound';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';
import i18n from '../../../translation';

const Home = () => {
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchVal, setSearchVal] = useState('');
  const { loginData: userInfo, isLoggedIn } = useSelector((state) => state.auth);
  const { casinoGames, casinoGamesLoading, filteredCasinoGames, filteredCasinoGamesLoading } = useSelector(
    (state) => state.casino.allGames
  );
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('aff');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [subCategoryTabs, setSubCategoryTabs] = useState([]);
  const { t } = useTranslation();
  const { activeWallet } = useSelector((state) => state.user);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const casinoPromoBanners = useMemo(
    () => promoBannerTextContent(i18n.language)?.casinoPromoBannerContent?.cardContent || [],
    [i18n.language]
  );

  const SUBCATEGORY_GAMES_LIMIT = isMobile ? 12 : 24;
  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchVal]);

  const lobbyTabs = useMemo(
    () =>
      casinoGames?.rows?.reduce((acc, game) => {
        const { gameSubCategoryId, name, imageUrl, gameCategoryId } = game || {};
        if (!gameSubCategoryId || acc.some((item) => item.categoryId === gameSubCategoryId)) {
          return acc;
        }

        acc.push({
          categoryId: gameSubCategoryId,
          name,
          imageUrl,
          gameCategoryId,
        });

        return acc;
      }, []) || [],
    [casinoGames?.rows]
  );
  useEffect(() => {
    if (!lobbyTabs?.length) return;
    setSubCategoryTabs((prevTabs) => {
      if (!prevTabs?.length) {
        return lobbyTabs;
      }
      const existingIds = new Set(prevTabs.map((tab) => tab.categoryId));
      const newTabs = lobbyTabs.filter((tab) => !existingIds.has(tab.categoryId));
      if (!newTabs.length) {
        return prevTabs;
      }
      return [...prevTabs, ...newTabs];
    });
  }, [lobbyTabs]);
  const resolvedTabsData = useMemo(() => {
    if (activeTabIndex === 0) {
      return lobbyTabs;
    }
    return subCategoryTabs.length ? subCategoryTabs : lobbyTabs;
  }, [activeTabIndex, lobbyTabs, subCategoryTabs]);

  const selectedTabCategoryId = activeTabIndex === 0 ? null : resolvedTabsData?.[activeTabIndex - 1]?.categoryId;

  useEffect(() => {
    if (activeTabIndex !== 0 && !selectedTabCategoryId) {
      return;
    }
    const isFilteredRequest = activeTabIndex !== 0 && !!selectedTabCategoryId;

    const payload = {
      userId: userInfo?.id,
      pageNo: 1,
      limit: activeTabIndex === 0 ? VIEW_ALL_DISPLAY_GAME_LIMIT : SUBCATEGORY_GAMES_LIMIT,
      isFilteredRequest,
    };
    const trimmedSearch = debouncedSearch?.trim();
    if (trimmedSearch) {
      payload.search = trimmedSearch;
    }
    if (debouncedSearch && trimmedSearch === '') {
      return;
    }

    if (isFilteredRequest) {
      payload.subCategory = [selectedTabCategoryId];
    }
    dispatch(getCasinoGamesStart(payload));
  }, [activeTabIndex, selectedTabCategoryId, debouncedSearch, userInfo?.id, dispatch]);

  useEffect(() => {
    if (isLoggedIn) navigate('/casino');
    if (token && !isLoggedIn) dispatch(toggleSignUpModal());
  }, [token, isLoggedIn, dispatch, navigate]);

  const handleFavouriteGame = useCallback(
    (game) => {
      if (!isLoggedIn) {
        openErrorToaster({ message: t('loginFirst') });
        return; // Explicit return
      }

      dispatch(
        addToFavGamesStart({
          casinoGameId: game?.casinoGameId,
          userId: userInfo?.id,
        })
      );
    },
    [isLoggedIn, dispatch, userInfo?.id]
  );

  const onGamePlayRedirect = useCallback(
    (game) => {
      // const isBonusCurrencyRestricted = activeWallet?.Currency?.code === 'BONUS' && environment === 'production';
      const isBonusCurrencyRestricted = false;
      if (isLoggedIn) {
        if (game?.casinoGameId && (activeWallet?.Currency?.code === 'FREE_BET' || isBonusCurrencyRestricted)) {
          openErrorToaster({
            message: isBonusCurrencyRestricted ? t('bonusCurrencyUnavailable') : t('InvalidCurrency'),
          });
          return;
        }
        navigate(
          `/casino/play-game/${game?.GameAggregator?.name?.en}/${game?.gameSubCategoryId}/${game?.casinoGameId}`
        );
        return; // Explicit return
      }

      openErrorToaster({ message: t('loginFirstPlay') });
    },
    [isLoggedIn, navigate, activeWallet, environment]
  );

  const formatGamesData = useCallback(
    (gamesData) =>
      gamesData?.rows?.map((game) => ({
        ...game,
        subCategory: game?.name,
        icon: game?.imageUrl ? (
          <Box component="img" src={game?.imageUrl} alt="subcategory-icon" sx={{ maxWidth: '100%', height: 'auto' }} />
        ) : (
          categoryIcons[game?.gameCategoryId]
        ),
      })) || [],
    [categoryIcons]
  );

  // const allGamesTabContent = useMemo(
  //   () =>
  //     formattedGames.length > 0 ? (
  //       formattedGames.map((games, index) => (
  //         <>
  //           <GameShowsTabContent
  //             key={index}
  //             games={games}
  //             categoryId={Number(games?.gameCategoryId)}
  //             handleFavouriteGame={handleFavouriteGame}
  //             onGamePlayRedirect={onGamePlayRedirect}
  //             isLoggedIn={isLoggedIn}
  //           />
  //           {games?.gameSubCategoryId === 56 && <ProvidersSliderSection />}
  //         </>
  //       ))
  //     ) : (
  //       <DataNotFound label={t('No Games Available')} />
  //     ),
  //   [formattedGames, handleFavouriteGame, onGamePlayRedirect]
  // );

  const renderGameSections = useCallback(
    (gamesData, loadingState, withSlider = false) => {
      if (loadingState) {
        return <ThreeDotLoader />;
      }

      const formattedGames = formatGamesData(gamesData);
      if (!formattedGames?.length) {
        return <DataNotFound label={t('No Games Available')} />;
      }

      return formattedGames.map((games, index) => (
        <React.Fragment key={games?.gameSubCategoryId || index}>
          <GameShowsTabContent
            games={games}
            categoryId={Number(games?.gameCategoryId)}
            handleFavouriteGame={handleFavouriteGame}
            onGamePlayRedirect={onGamePlayRedirect}
            isLoggedIn={isLoggedIn}
          />
          {withSlider && (games?.gameSubCategoryId === 56 || games?.name?.en === 'Live Casino') && (
            <ProvidersSliderSection />
          )}
        </React.Fragment>
      ));
    },
    [formatGamesData, handleFavouriteGame, onGamePlayRedirect, isLoggedIn, t]
  );

  const isFilteredTabActive = activeTabIndex !== 0;
  const activeTabGames = isFilteredTabActive ? filteredCasinoGames : casinoGames;
  const activeTabLoading = isFilteredTabActive ? filteredCasinoGamesLoading : casinoGamesLoading;

  const allGamesTabContent = useMemo(
    () => renderGameSections(casinoGames, casinoGamesLoading, true),
    [casinoGames, casinoGamesLoading, renderGameSections]
  );

  const categoryTabContent = useMemo(
    () => renderGameSections(activeTabGames, activeTabLoading, false),
    [activeTabGames, activeTabLoading, renderGameSections]
  );

  const handleTabChange = useCallback((event, newValue) => {
    setActiveTabIndex(newValue);
  }, []);

  const linkGamesTab = useMemo(
    () => [
      { label: t('lobby'), icon: <HomeIcon />, categoryId: 0 },
      ...(resolvedTabsData?.map((tab) => ({
        label: formatName(tab?.name?.[i18n.language] || tab?.name?.en) || 'Unknown',
        icon: tab?.imageUrl ? <img src={tab.imageUrl} alt="img" /> : categoryIcons[tab?.categoryId],
        categoryId: tab?.categoryId,
      })) || []),
    ],
    [resolvedTabsData, categoryIcons, t, i18n.language]
  );

  const linkGamesTabPanel = useMemo(
    () => linkGamesTab.map((_, index) => ({ content: index === 0 ? allGamesTabContent : categoryTabContent })),
    [linkGamesTab, allGamesTabContent, categoryTabContent]
  );

  return (
    <CasinoHomeWrapper>
      <Box className="casino-home-page-wrap">
        <Box className="casino-home-section">
          <Box className="casino-home-wrap">
            <PromoBannerSection cardContent={casinoPromoBanners} />

            <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />

            <CustomTabs
              tabs={linkGamesTab}
              tabPanels={linkGamesTabPanel}
              defaultValue={0}
              useButtonTabs={false}
              onChange={handleTabChange}
              value={activeTabIndex}
            />

            {/* <ProvidersSliderSection /> */}

            {/* <BetsTableSection /> */}
            {/* <LiveCasinoBets/> */}
          </Box>
        </Box>
      </Box>
    </CasinoHomeWrapper>
  );
};

export default Home;
