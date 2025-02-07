import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box } from '@mui/material';
import { toggleSignUpModal } from '../../../redux-saga/UI/UI.redux';
import casinoPageTextContent from './constant';
import CasinoHomeWrapper from './style';
import PromoBannerSection from '../../../components/Common_Sections/PromoBannerSection';
import CustomSearchField from '../../../components/Common_UI/CustomSearchField';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import HomeIcon from '../../../assets/icons/Home';
import DiamondIcon from '../../../assets/icons/Diamond';
import SlotIcon from '../../../assets/icons/Slot';
import LiveCasinoIcon from '../../../assets/icons/Live-Casino';
import GameShowsIcon from '../../../assets/icons/Game-Shows';
import TableGamesIcon from '../../../assets/icons/Table-Games';
import LobbyTabContent from './components/GamesTabContent/LobbyTabContent';
import BetskiOriginalsTabContent from './components/GamesTabContent/BetskiOriginalsTabContent';
import SlotsTabContent from './components/GamesTabContent/SlotsTabContent';
import LiveCasinoTabContent from './components/GamesTabContent/LiveCasinoTabContent';
import TableGamesTabContent from './components/GamesTabContent/TableGamesTabContent';
import GameShowsTabContent from './components/GamesTabContent/GameShowsTabContent';
import BetTabContent from './components/BetsTabContent/BetTabContent';

const linkGamesTab = [
  { label: 'Lobby', icon: <HomeIcon />, href: '/' },
  { label: 'Betski Originals', icon: <DiamondIcon />, href: '/' },
  { label: 'Slots', icon: <SlotIcon />, href: '/' },
  { label: 'Live Casino', icon: <LiveCasinoIcon />, href: '/' },
  { label: 'Game Shows', icon: <GameShowsIcon />, href: '/' },
  { label: 'Table Games', icon: <TableGamesIcon />, href: '/' },
];
const linkGamesTabPanel = [
  { content: <LobbyTabContent /> },
  { content: <BetskiOriginalsTabContent /> },
  { content: <SlotsTabContent /> },
  { content: <LiveCasinoTabContent /> },
  { content: <GameShowsTabContent /> },
  { content: <TableGamesTabContent /> },
];

const linkBetsTab = [
  { label: 'Bets', href: '/' },
  { label: 'My Bets', href: '/' },
  { label: 'High Rollers', href: '/' },
  { label: 'Weekly Race', href: '/' },
];
const linkBetsTabPanel = [
  { content: <BetTabContent /> },
  { content: <BetTabContent /> },
  { content: <BetTabContent /> },
  { content: <BetTabContent /> },
];

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('aff');
  const dispatch = useDispatch();

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/casino');
    }
    if (token && !isLoggedIn) dispatch(toggleSignUpModal());
  }, [token, isLoggedIn, dispatch, navigate]);

  return (
    <CasinoHomeWrapper>
      <Box className="casino-home-page-wrap">
        <PromoBannerSection cardContent={casinoPageTextContent.casinoPromoBannerContent.cardContent} />

        <CustomSearchField />

        <CustomTabs tabs={linkGamesTab} tabPanels={linkGamesTabPanel} defaultValue={0} useButtonTabs={false} />

        <CustomTabs tabs={linkBetsTab} tabPanels={linkBetsTabPanel} defaultValue={0} useButtonTabs={false} />
      </Box>
    </CasinoHomeWrapper>
  );
};

export default Home;
