import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import MyBets from '@page/Sportsbook/MyBets';
import { useDispatch, useSelector } from 'react-redux';
import SportsbookHomeWrapper from './style';
import PromoBannerSection from '../../../components/Common_Sections/PromoBannerSection';
import CustomSearchField from '../../../components/Common_UI/CustomSearchField';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import LobbyTabContent from './components/GamesTabContent/LobbyTabContent';
import HomeIcon from '../../../assets/icons/Home';
import BetIcon from '../../../assets/icons/Bet';
// import HeartStrokeIcon from '../../../assets/icons/Heart-Stroke';
import StartingSoonIcon from '../../../assets/icons/Starting-Soon';
import promoBannerTextContent from '../../../components/Common_Sections/PromoBannerSection/constant';
import Prematches from './Prematches';
import { getAuthToken } from '../../../utils/tokenOps';
import BetsTableSection from '../BetsTableSection';
import { getSportsAllStart } from '../../../redux-saga/sportsbook/sport/sport.redux';

const Home = () => {
  const { userData } = useSelector((state) => state.profile);
  const dispatch = useDispatch();
  const isLoggedIn = getAuthToken() && userData;
  const [searchVal, setSearchVal] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const linkGamesTab = isLoggedIn
    ? [
        { label: 'Lobby', icon: <HomeIcon />, href: '/' },
        { label: 'My Bets', icon: <BetIcon />, href: '/' },
        // { label: 'Favourites', icon: <HeartStrokeIcon />, href: '/' },
        { label: 'Starting Soon', icon: <StartingSoonIcon />, href: '/' },
      ]
    : [
        { label: 'Lobby', icon: <HomeIcon />, href: '/' },
        // { label: 'Favourites', icon: <HeartStrokeIcon />, href: '/' },
        { label: 'Starting Soon', icon: <StartingSoonIcon />, href: '/' },
      ];

  const linkGamesTabPanel = isLoggedIn
    ? [
        { content: <LobbyTabContent searchText={debouncedSearch} /> },
        { content: <MyBets /> },
        { content: <Prematches /> },
      ]
    : [{ content: <LobbyTabContent searchText={debouncedSearch} /> }, { content: <Prematches /> }];
  useEffect(() => {
    dispatch(getSportsAllStart());
  }, []);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchVal]);

  return (
    <SportsbookHomeWrapper>
      <Box className="sportsbook-home-page-wrap">
        <Box className="sportsbook-home-section">
          <Box className="sportsbook-home-wrap">
            <PromoBannerSection cardContent={promoBannerTextContent.sportsbookPromoBannerContent.cardContent} />

            <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />

            <CustomTabs tabs={linkGamesTab} tabPanels={linkGamesTabPanel} defaultValue={0} useButtonTabs={false} />

            <BetsTableSection />
          </Box>
        </Box>
      </Box>
    </SportsbookHomeWrapper>
  );
};

export default Home;
