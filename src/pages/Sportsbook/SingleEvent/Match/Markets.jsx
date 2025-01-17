/* eslint-disable react-refresh/only-export-components */
import { Typography } from '@mui/material';
import React, { memo } from 'react';
import { useSelector } from 'react-redux';
// import MarketFilters from './MarketFilters';
import MarketLoader from './MarketLoader';
import Market from './Market';

const Markets = ({ betStatus, isLive, singleEventMarket, marketIds }) => {
  const marketLoading = useSelector((state) => state.sportsbook.singleEvent.marketLoading);

  const getMarkets = () => {
    const marketsArr = [];
    marketIds?.forEach((marketId) => {
      const market = singleEventMarket[ marketId ];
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

  return marketLoading ? <MarketLoader /> : getMarkets();
};

export default memo(Markets);
