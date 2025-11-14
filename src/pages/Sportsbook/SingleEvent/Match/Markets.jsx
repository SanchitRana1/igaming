/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Market from './Market';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import { getParsedJson } from '../../../../helpers/sportsBookHelper';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';

// const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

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

  /** ✅ Separate player markets and normal markets */
  const playerMarketsMap = {};
  const normalMarkets = [];

  marketIds?.forEach((marketId) => {
    const market = singleEventMarket?.[marketId];
    if (!market) return;

    const specifier = getParsedJson(market?.matchMarket?.specifier);
    const isPlayerMarket = Array.isArray(specifier)
      ? specifier.some((s) => s.name === 'player' && s.type === 'string')
      : false;

    if (isPlayerMarket) {
      // get player ID from specialBetValue
      const firstOutcome = market?.outcome?.[0];
      if (!firstOutcome?.specialBetValue) return;

      const playerPart = firstOutcome?.specialBetValue?.split('|').find((v) => v.includes('player='));
      if (!playerPart) return;

      const playerId = playerPart?.split('=')[1];

      if (!playerMarketsMap[playerId]) {
        playerMarketsMap[playerId] = [];
      }
      playerMarketsMap[playerId].push(market);
    } else {
      normalMarkets.push(market);
    }
  });

  /** ✅ Render one Market component */
  const renderMarkets = (marketsArr) =>
    marketsArr
      .filter((m) => m?.outcome?.length > 0)
      .map((market) => {
        const isMarketActive = market?.status === 'active';
        return (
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
      });

  /** ✅ Render player accordions */
  const renderPlayerAccordions = () => {
    const playerIds = Object.keys(playerMarketsMap);
    if (!playerIds.length) return null;

    return playerIds.map((playerId) => (
      <CustomAccordion
        key={playerId}
        panelId={playerId}
        titleText={playerId}
        accordionContent={renderMarkets(playerMarketsMap[playerId])}
      />
    ));
  };

  if (marketLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="150px">
        <ThreeDotLoader />
      </Box>
    );
  }

  if (categoryName === 'Same Game Multi') {
    return <DataNotFound label={t('comingSoon')} />;
  }

  const playerAccordions = renderPlayerAccordions();
  const normalMarketComponents = renderMarkets(normalMarkets);

  if (!playerAccordions && normalMarketComponents.length === 0) {
    return <DataNotFound label={t('noMarketFound')} />;
  }

  return (
    <>
      {playerAccordions}
      {normalMarketComponents}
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
