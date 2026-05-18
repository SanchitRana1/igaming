import React, { useEffect, useState, useMemo } from 'react';
import { Box } from '@mui/material';
import MyBets from '@page/Sportsbook/MyBets';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import PromoBannerSection from '../../../components/Common_Sections/PromoBannerSection';
// import CustomSearchField from '../../../components/Common_UI/CustomSearchField';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import LobbyTabContent from './components/GamesTabContent/LobbyTabContent';
import HomeIcon from '../../../assets/icons/Home';
import BetIcon from '../../../assets/icons/Bet';
import StartingSoonIcon from '../../../assets/icons/Starting-Soon';
import promoBannerTextContent from '../../../components/Common_Sections/PromoBannerSection/constant';
import Prematches from './Prematches';
import { getAuthToken } from '../../../utils/tokenOps';
// import BetsTableSection from '../BetsTableSection';
import { getSportsAllStart } from '../../../redux-saga/sportsbook/sport/sport.redux';
import i18n from '../../../translation';
import CustomPopperSearchField from '../../../components/Common_UI/CustomPopperSearchField';
import SportsbookHomeWrapper from './style';
import PopperSearchContent from './PopperSearchContent/PopperSearchContent';
// import useLandingHooks from '../../Home/hooks/useLandingHooks';
// import GamesSliderSection from '../../../components/Common_Sections/GamesSliderSection';

const Home = () => {
  const { t } = useTranslation();
  const { userData } = useSelector((state) => state.profile);
  const dispatch = useDispatch();
  const isLoggedIn = getAuthToken() && userData;
  const [searchVal, setSearchVal] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const sportsPromoBanners = useMemo(
    () => promoBannerTextContent(i18n.language)?.sportsbookPromoBannerContent?.cardContent || [],
    [i18n.language]
  );
  // const {
  //   homeGames,
  //   handleFavouriteGame,
  //   onGamePlayRedirect,
  // } = useLandingHooks(t);

  const linkGamesTab = isLoggedIn
    ? [
        { label: t('tabs.lobby'), icon: <HomeIcon />, href: '/' },
        { label: t('tabs.myBets'), icon: <BetIcon />, href: '/' },
        { label: t('tabs.startingSoon'), icon: <StartingSoonIcon />, href: '/' },
      ]
    : [
        { label: t('tabs.lobby'), icon: <HomeIcon />, href: '/' },
        { label: t('tabs.startingSoon'), icon: <StartingSoonIcon />, href: '/' },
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
  }, [dispatch]);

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
            <PromoBannerSection cardContent={sportsPromoBanners} />

            <CustomPopperSearchField searchVal={searchVal} showPopper={debouncedSearch} setSearchVal={setSearchVal}>
              <PopperSearchContent searchText={debouncedSearch} />
              <LobbyTabContent searchText={searchVal} onlyTopSports />
              {/* <GamesSliderSection
              key={homeGames?.[0]}
              games={homeGames?.[0]}
              categoryId={Number(homeGames?.[0]?.gameCategoryId)}
              handleFavouriteGame={handleFavouriteGame}
              onGamePlayRedirect={onGamePlayRedirect}
              isLoggedIn={isLoggedIn}
              onlyTopCasino
              /> */}
            </CustomPopperSearchField>

            {/* <CustomSearchField
              searchVal={searchVal}
              setSearchVal={setSearchVal}
              placeholder={t('tabs.search.placeholder')}
            /> */}

            <CustomTabs tabs={linkGamesTab} tabPanels={linkGamesTabPanel} defaultValue={0} useButtonTabs={false} />

            {/* <BetsTableSection /> */}
          </Box>
        </Box>
      </Box>
    </SportsbookHomeWrapper>
  );
};

export default Home;
