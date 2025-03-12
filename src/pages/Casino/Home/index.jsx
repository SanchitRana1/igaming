import React, { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { groupBy } from 'lodash';

import { Box } from '@mui/material';
import PromoBannerSection from '@component/Common_Sections/PromoBannerSection';
import CustomSearchField from '@component/Common_UI/CustomSearchField';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import BetsTableSection from '@component/Common_Sections/BetsTableSection';
import { toggleSignUpModal } from '@reduxSaga/UI/UI.redux';
import HomeIcon from '@assets/icons/Home';
import DiamondIcon from '@assets/icons/Diamond';
import SlotIcon from '@assets/icons/Slot';
import LiveCasinoIcon from '@assets/icons/Live-Casino';
import GameShowsIcon from '@assets/icons/Game-Shows';
import TableGamesIcon from '@assets/icons/Table-Games';
import casinoPageTextContent from './constant';
import CasinoHomeWrapper from './style';
import GameShowsTabContent from './components/GamesTabContent/GameShowsTabContent';
// import LiveCasinoTabContent from './components/GamesTabContent/LiveCasinoTabContent';
// import LobbyTabContent from './components/GamesTabContent/LobbyTabContent';
// import BetskiOriginalsTabContent from './components/GamesTabContent/BetskiOriginalsTabContent';
// import SlotsTabContent from './components/GamesTabContent/SlotsTabContent';
// import TableGamesTabContent from './components/GamesTabContent/TableGamesTabContent';
import { addToFavGamesStart, getCasinoGamesStart } from '../../../redux-saga/casino/allGames/allGames.redux';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';

// const linkGamesTab = [
//   { label: 'Lobby', icon: <HomeIcon />, categoryId: 1 },
//   { label: 'Betski Originals', icon: <DiamondIcon />, categoryId: 2 },
//   { label: 'Slots', icon: <SlotIcon />, categoryId: 3 },
//   { label: 'Live Casino', icon: <LiveCasinoIcon />, categoryId: 4 },
//   { label: 'Game Shows', icon: <GameShowsIcon />, categoryId: 5 },
//   { label: 'Table Games', icon: <TableGamesIcon />, categoryId: 6 },
// ];

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userData: userInfo } = useSelector((state) => state.user);
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('aff');

  const { casinoGames } = useSelector((state) => state.casino.allGames);
  const categoryIcons = {
    0: <HomeIcon />,
    1: <SlotIcon />,
    2: <DiamondIcon />,
    4: <LiveCasinoIcon />,
    5: <GameShowsIcon />,
    6: <TableGamesIcon />,
  };

  const linkGamesTab =
    casinoGames?.rows?.reduce((acc, game) => {
      const { gameCategoryId, name } = game.GameCategory || {};
      if (!gameCategoryId || acc.some((item) => item.categoryId === gameCategoryId)) return acc;

      acc.push({
        label: name?.en || 'Unknown',
        icon: categoryIcons[gameCategoryId],
        categoryId: gameCategoryId,
      });

      return acc;
    }, []) || [];

  console.log('jghghg', linkGamesTab);
  useEffect(() => {
    if (isLoggedIn) {
      navigate('/casino');
    }
    if (token && !isLoggedIn) dispatch(toggleSignUpModal());
  }, [token, isLoggedIn, dispatch, navigate]);

  useEffect(() => {
    dispatch(
      getCasinoGamesStart({
        userId: userInfo?.id,
        pageNo: 1,
        limit: 100,
        search: '',
      })
    );
  }, [userInfo, dispatch]);

  const handleFavouriteGame = (game) => {
    // eslint-disable-next-line no-debugger

    if (!isLoggedIn) {
      return openErrorToaster({ message: 'loginFirst' });
    }
    dispatch(
      addToFavGamesStart({
        casinoGameId: game?.casinoGameId,
        userId: userInfo?.id,
      })
    );
    return {};
  };

  const onGamePlayRedirect = useCallback(
    (gme) => {
      if (isLoggedIn) {
        navigate(`/casino/play-game/${gme?.casinoGameId}`);
      } else {
        openErrorToaster({ message: 'loginFirstPlay' });
      }
      // if (searchPopup && getAuthToken) {
      //   closeModal(false);
      // }
    },
    [isLoggedIn, navigate]
  );

  const newData = casinoGames?.rows?.map((data) => ({
    ...data,
    gameCategoryId: data?.GameCategory?.gameCategoryId,
  }));
  const categoryWiseGames = newData && Object.values(groupBy(newData, 'gameCategoryId'));
  console.log('categoryWiseGames', categoryWiseGames);
  // const linkGamesTabPanel = [
  //   { content: <LobbyTabContent games={categorizedGames[1] || []} /> },
  //   { content: <BetskiOriginalsTabContent games={categorizedGames[2] || []} /> },
  //   { content: <SlotsTabContent games={categorizedGames[3] || []} /> },
  //   { content: <LiveCasinoTabContent games={categorizedGames[4] || []} /> },
  //   { content: <GameShowsTabContent games={categorizedGames[5] || []} /> },
  //   { content: <TableGamesTabContent games={categorizedGames[6] || []} /> },
  // ];
  const linkGamesTabPanel =
    categoryWiseGames &&
    Object.entries(categoryWiseGames).map(([categoryId, games]) => ({
      content: (
        <GameShowsTabContent
          key={categoryId}
          games={games}
          categoryId={Number(categoryId)}
          handleFavouriteGame={handleFavouriteGame}
          onGamePlayRedirect={onGamePlayRedirect}
        />
      ),
    }));

  return (
    <CasinoHomeWrapper>
      <Box className="casino-home-page-wrap">
        <Box className="casino-home-section">
          <Box className="casino-home-wrap">
            <PromoBannerSection cardContent={casinoPageTextContent.casinoPromoBannerContent.cardContent} />

            <CustomSearchField />

            <CustomTabs tabs={linkGamesTab} tabPanels={linkGamesTabPanel} defaultValue={0} useButtonTabs={false} />

            <BetsTableSection />
          </Box>
        </Box>
      </Box>
    </CasinoHomeWrapper>
  );
};

export default Home;
