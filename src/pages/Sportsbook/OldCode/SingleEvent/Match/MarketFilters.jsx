/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Typography } from '@mui/material';
import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  getSingleEventMarketStart,
  selectMarketCategory,
} from '../../../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';

const MarketFilters = ({ isLive, matchId, sportId, tournamentId }) => {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const marketCategories = useSelector((state) => state.sportsbook.singleEvent.marketCategories);
  const selectedMarketCategory = useSelector((state) => state.sportsbook.singleEvent.selectedMarketCategory);
  const marketLoading = useSelector((state) => state.sportsbook.singleEvent.marketLoading);

  const handleMarketClick = (categoryId) => {
    dispatch(getSingleEventMarketStart({ matchId, sportId, tournamentId, isLive, categoryId }));
    dispatch(selectMarketCategory({ categoryId }));
  };

  return (
    <Box className="odds-filter-btn-box">
      {marketCategories.map((category) => (
        <Button
          disabled={marketLoading}
          key={category.marketCategoryId}
          className={selectedMarketCategory === category.marketCategoryId ? 'active' : ''}
          onClick={() => handleMarketClick(category.marketCategoryId)}
        >
          <Typography variant="subtitle1">{category?.name[i18n.language]}</Typography>
          {/* <Typography variant="subtitle2">13</Typography> */}
        </Button>
      ))}
    </Box>
  );
};

export default memo(MarketFilters);
