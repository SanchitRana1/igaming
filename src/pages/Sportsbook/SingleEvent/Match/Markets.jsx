/* eslint-disable react-refresh/only-export-components */
import { Box, CircularProgress } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
// import MarketFilters from './MarketFilters';
import { useTranslation } from 'react-i18next';
import Market from './Market';
// import { isAllOutcomesLocked } from '../../../../helpers/sportsBookHelper';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';

const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

const Markets = ({
  betStatus,
  isLive,
  singleEventMarket,
  marketIds,
  onLoadMore,
  showLoadMore,
  providerMatchId,
  matchDetails,
  categoryName,
}) => {
  const { t } = useTranslation();
  const marketLoading = useSelector((state) => state?.sportsbook?.singleEvent?.marketLoading);
  const isLoadingMoreMarkets = useSelector((state) => state.sportsbook.singleEvent.isLoadingMoreMarkets);

  const getMarkets = () => {
    // if (!Array.isArray(marketIds) || marketIds.length === 0) {
    //   return (
    //     <Typography textAlign="center" variant="subtitle1">
    //       Markets Not Found
    //     </Typography>
    //   );
    // }
    const marketsArr = [];
    marketIds?.forEach((marketId) => {
      const market = singleEventMarket?.[marketId];
      // const isOutcomesLocked = isAllOutcomesLocked(market?.outcome);
      const isMarketActive = market?.status === 'active';
      if (LockStatus) {
        if (market?.outcome?.length > 0) {
          marketsArr.push(
            <Market
              key={market.matchMarketId}
              market={market}
              isMarketActive={isMarketActive}
              isLive={isLive}
              betStatus={betStatus}
              providerMatchId={providerMatchId}
              matchDetails={matchDetails}
            />
          );
        }
      } else if (market?.outcome?.length > 0) {
        marketsArr.push(
          <Market
            key={market.matchMarketId}
            market={market}
            isMarketActive={isMarketActive}
            isLive={isLive}
            betStatus={betStatus}
            providerMatchId={providerMatchId}
            matchDetails={matchDetails}
          />
        );
      }
    });
    if (marketsArr.length === 0) {
      return <DataNotFound label={t('noMarketFound')} />;
    }
    return marketsArr;
  };

  return marketLoading ? (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="150px">
      <ThreeDotLoader />
    </Box>
  ) : (
    <>
      {categoryName === 'Same Game Multi' ? <DataNotFound label={t('comingSoon')} /> : getMarkets()}
      {showLoadMore && (
        <Box display="flex" justifyContent="center" mt={2}>
          <CustomButton buttonType="tertiary" onClick={onLoadMore} disabled={isLoadingMoreMarkets}>
            {isLoadingMoreMarkets ? <CircularProgress size={20} /> : t('loadMore')}
          </CustomButton>
        </Box>
      )}
    </>
  );
};

export default Markets;
