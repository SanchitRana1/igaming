/* eslint-disable react-refresh/only-export-components */
import { Box, CircularProgress, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
// import MarketFilters from './MarketFilters';
import Market from './Market';
import { isAllOutcomesLocked } from '../../../../helpers/sportsBookHelper';

const Markets = ({ betStatus, isLive, singleEventMarket, marketIds }) => {
  const marketLoading = useSelector((state) => state?.sportsbook?.singleEvent?.marketLoading);

  const getMarkets = () => {
    // if (!Array.isArray(marketIds) || marketIds.length === 0) {
    //   return (
    //     <Typography textAlign="center" variant="subtitle1">
    //       Markets Not Found
    //     </Typography>
    //   );
    // }
    const marketsArr = [];

    marketIds.forEach((marketId) => {
      const market = singleEventMarket?.[marketId];
      const isOutcomesLocked = isAllOutcomesLocked(market?.outcome);
      const isMarketActive = market?.status === 'active';
      if (market?.outcome?.length > 0 && !isOutcomesLocked && isMarketActive) {
        marketsArr.push(
          <Market
            key={market.matchMarketId}
            market={market}
            isMarketActive={isMarketActive}
            isLive={isLive}
            betStatus={betStatus}
          />
        );
      }
    });
    if (marketsArr.length === 0) {
      return (
        <Typography textAlign="center" variant="subtitle1">
          Markets Not Found
        </Typography>
      );
    }
    return marketsArr;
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
