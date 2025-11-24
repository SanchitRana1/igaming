import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box } from '@mui/material';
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
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchVal, setSearchVal] = useState('');
  const { loginData: userInfo, isLoggedIn } = useSelector((state) => state.auth);
  const { casinoGames, casinoGamesLoading } = useSelector((state) => state.casino.allGames);
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('aff');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const { t } = useTranslation();
  const { activeWallet } = useSelector((state) => state.user);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchVal]);

  useEffect(() => {
    dispatch(
      getCasinoGamesStart({
        userId: userInfo?.id,
        pageNo: 1,
        limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
        search: searchVal,
      })
    );
  }, [userInfo?.id, dispatch, debouncedSearch]);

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
      if (isLoggedIn) {
        if (game?.casinoGameId && ['FREE_BET'].includes(activeWallet?.Currency?.code)) {
          openErrorToaster({ message: t('InvalidCurrency') });
          return;
        }
        navigate(
          `/casino/play-game/${game?.GameAggregator?.name?.en}/${game?.gameSubCategoryId}/${game?.casinoGameId}`
        );
        return; // Explicit return
      }

      openErrorToaster({ message: t('loginFirstPlay') });
    },
    [isLoggedIn, navigate, activeWallet]
  );

  const formattedGames = useMemo(
    () =>
      casinoGames?.rows?.map((game) => ({
        ...game,
        subCategory: game?.name,
        icon: game?.imageUrl ? (
          <Box component="img" src={game?.imageUrl} alt="subcategory-icon" sx={{ maxWidth: '100%', height: 'auto' }} />
        ) : (
          categoryIcons[game?.gameCategoryId]
        ),
      })) || [],
    [casinoGames?.rows, categoryIcons]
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

  const allGamesTabContent = useMemo(() => {
    if (casinoGamesLoading) {
      return <ThreeDotLoader />;
    }

    if (!casinoGames?.rows?.length) {
      return <DataNotFound label={t('No Games Available')} />;
    }

    return formattedGames.map((games, index) => (
      <React.Fragment key={index}>
        <GameShowsTabContent
          games={games}
          categoryId={Number(games?.gameCategoryId)}
          handleFavouriteGame={handleFavouriteGame}
          onGamePlayRedirect={onGamePlayRedirect}
          isLoggedIn={isLoggedIn}
        />
        {(games?.gameSubCategoryId === 56 || games?.name?.en === 'Live Casino') && <ProvidersSliderSection />}
      </React.Fragment>
    ));
  }, [casinoGamesLoading, casinoGames?.rows, formattedGames, handleFavouriteGame, onGamePlayRedirect, isLoggedIn, t]);

  const linkGamesTab = useMemo(
    () => [
      { label: t('lobby'), icon: <HomeIcon />, categoryId: 0 },
      ...(casinoGames?.rows?.reduce((acc, game) => {
        const { gameSubCategoryId, name, imageUrl } = game || {};
        if (!gameSubCategoryId || acc.some((item) => item.gameSubCategoryId === gameSubCategoryId)) return acc;

        acc.push({
          label: formatName(name?.[i18n.language] || name?.en) || 'Unknown',
          icon: imageUrl ? <img src={imageUrl} alt="img" /> : categoryIcons[gameSubCategoryId],
          categoryId: gameSubCategoryId,
        });

        return acc;
      }, []) || []),
    ],
    [casinoGames?.rows, categoryIcons]
  );

  const linkGamesTabPanel = useMemo(
    () => [
      { content: allGamesTabContent },
      ...(formattedGames.map((games, index) => ({
        content: (
          <GameShowsTabContent
            key={index}
            games={games}
            categoryId={Number(games?.gameCategoryId ?? 0)}
            handleFavouriteGame={handleFavouriteGame}
            onGamePlayRedirect={onGamePlayRedirect}
            isLoggedIn={isLoggedIn}
          />
        ),
      })) ?? []),
    ],
    [formattedGames, allGamesTabContent, handleFavouriteGame, onGamePlayRedirect]
  );

  return (
    <CasinoHomeWrapper>
      <Box className="casino-home-page-wrap">
        <Box className="casino-home-section">
          <Box className="casino-home-wrap">
            <PromoBannerSection cardContent={promoBannerTextContent.casinoPromoBannerContent.cardContent} />

            <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />

            <CustomTabs tabs={linkGamesTab} tabPanels={linkGamesTabPanel} defaultValue={0} useButtonTabs={false} />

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
