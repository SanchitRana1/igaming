/* eslint-disable react-refresh/only-export-components */
import { Box, CircularProgress, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
// import MarketFilters from './MarketFilters';
import Market from './Market';

const Markets = ({ betStatus, isLive, singleEventMarket, marketIds }) => {
  const marketLoading = useSelector((state) => state.sportsbook.singleEvent.marketLoading);

  const getMarkets = () => {
    const marketsArr = [];
    marketIds?.forEach((marketId) => {
      const market = singleEventMarket[marketId];
      if (market?.outcome.length) {
        marketsArr.push(
          <Market
            key={market.matchMarketId}
            market={market}
            isMarketActive={market?.status === 'active'}
            isLive={isLive}
            betStatus={betStatus}
          />
        );
      }
    });
    return marketsArr.length ? (
      marketsArr
    ) : (
      <Typography textAlign="center" variant="subtitle1">
        Markets Not Found
      </Typography>
    );
  };

  return marketLoading ? (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="150px">
      <CircularProgress />
    </Box>
  ) : (
    getMarkets()
  );
};

export default Markets;
