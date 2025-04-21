import React from 'react';
import { Box } from '@mui/material';
import SportsbookHomeWrapper from './style';
import PromoBannerSection from '../../../components/Common_Sections/PromoBannerSection';
import CustomSearchField from '../../../components/Common_UI/CustomSearchField';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import LobbyTabContent from './components/GamesTabContent/LobbyTabContent';
import HomeIcon from '../../../assets/icons/Home';
import BetIcon from '../../../assets/icons/Bet';
import HeartStrokeIcon from '../../../assets/icons/Heart-Stroke';
// import BetsTableSection from '../../../components/Common_Sections/BetsTableSection';
import StartingSoonIcon from '../../../assets/icons/Starting-Soon';
import promoBannerTextContent from '../../../components/Common_Sections/PromoBannerSection/constant';

const linkGamesTab = [
  { label: 'Lobby', icon: <HomeIcon />, href: '/' },
  { label: 'My Bets', icon: <BetIcon />, href: '/' },
  { label: 'Favourites', icon: <HeartStrokeIcon />, href: '/' },
  { label: 'Starting Soon', icon: <StartingSoonIcon />, href: '/' },
];
const linkGamesTabPanel = [
  { content: <LobbyTabContent /> },
  { content: <LobbyTabContent /> },
  { content: <LobbyTabContent /> },
  { content: <LobbyTabContent /> },
];

const Home = () => (
  <SportsbookHomeWrapper>
    <Box className="sportsbook-home-page-wrap">
      <Box className="sportsbook-home-section">
        <Box className="sportsbook-home-wrap">
          <PromoBannerSection cardContent={promoBannerTextContent.sportsbookPromoBannerContent.cardContent} />

          <CustomSearchField />

          <CustomTabs tabs={linkGamesTab} tabPanels={linkGamesTabPanel} defaultValue={0} useButtonTabs={false} />

          {/* <BetsTableSection /> */}
        </Box>
      </Box>
    </Box>
  </SportsbookHomeWrapper>
);

export default Home;
