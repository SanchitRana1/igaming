/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import PopperSearchContentWrapper from './style';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import LobbyTabContent from '../components/GamesTabContent/LobbyTabContent';
import PopperSearchContentMarkets from './components/PopperSearchContentMarkets';

import SportsbookOddsWrapper from '../../../../components/Common_Sections/SportsbookOddsSection/style';
import MatchContent from './components/MatchContent';
import i18n from '../../../../translation';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import { navigateToPage } from '../../../../helpers/store-operations';
import {
  closeEventsSocket,
  getLiveMatchesStart,
  getSearchedMatchesStart,
  getTopSportMatchesStart,
} from '../../../../redux-saga/sportsbook/matches/matches.redux';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import usePopperSearchContent from './hooks/usePopperSearchContent';

const PopperSearchContent = ({ searchText }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { searchedMatches, searchedMatchesLoading, sportsTabs, tabPanels } = usePopperSearchContent({ searchText });

  useEffect(() => {
    if (searchText) {
      dispatch(getSearchedMatchesStart({ search: searchText }));
    }
    return () => {
      dispatch(closeEventsSocket({ topMatches: true }));
    };
  }, [searchText]);

  if (searchedMatchesLoading) {
    return (
      <Box sx={{ margin: '1rem' }}>
        <ThreeDotLoader />
      </Box>
    );
  }

  if (!searchedMatchesLoading && searchedMatches?.length === 0 && searchText) {
    return (
      <Box className="data-not-found-box" sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        <Typography sx={{ fontWeight: 600 }}>{t('noMatchesFound')}.</Typography>
      </Box>
    );
  }

  return (
    <PopperSearchContentWrapper className="popper-search-content-wrapper">
      <CustomTabs
        tabs={sportsTabs}
        tabPanels={tabPanels}
        defaultValue={0}
        className="popper-search-content-tabs-wrapper"
      />
    </PopperSearchContentWrapper>
  );
};

export default PopperSearchContent;
