/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Market from './Market';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import { getParsedJson } from '../../../../helpers/sportsBookHelper';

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

  /** ------------------------------------------------------
   *  TEAM → PLAYER → MARKETS (TEAM FROM OUTCOME)
   * ------------------------------------------------------ */

  const teamMap = {}; // teamName → playerMap
  const normalMarkets = [];

  marketIds?.forEach((marketId) => {
    const market = singleEventMarket?.[marketId];
    if (!market) return;

    const specifier = getParsedJson(market?.matchMarket?.specifier);

    const isPlayerMarket =
      Array.isArray(specifier) && specifier.some((s) => s.name === 'player' && s.type === 'string');

    const firstOutcome = market?.outcome?.[0];

    if (isPlayerMarket && firstOutcome) {
      /** TEAM — NOW EXTRACTED FROM OUTCOME */
      const teamName = firstOutcome.team || 'Unknown Team';

      /** PLAYER NAME FROM specialBetValue */
      let playerName = 'Unknown Player';
      if (firstOutcome.specialBetValue) {
        const values = Object.fromEntries(firstOutcome.specialBetValue.split('|').map((v) => v.split('=')));
        playerName = values.player || 'Unknown Player';
      }

      if (!teamMap[teamName]) teamMap[teamName] = {};
      if (!teamMap[teamName][playerName]) teamMap[teamName][playerName] = [];

      const clonedMarket = {
        ...market,
        outcome: market.outcome.map((o) => ({ ...o })),
      };

      teamMap[teamName][playerName].push(clonedMarket);
    } else {
      normalMarkets.push({
        ...market,
        outcome: market.outcome?.map((o) => ({ ...o })) || [],
      });
    }
  });

  /** ------------------------------------------------------
   *  Market Renderer
   * ------------------------------------------------------ */
  const renderMarkets = (marketsArr) =>
    marketsArr
      ?.filter((m) => m?.outcome?.length)
      .map((market) => (
        <Market
          key={market.matchMarketId}
          market={market}
          isMarketActive={market?.status === 'active'}
          isLive={isLive}
          betStatus={betStatus}
          providerMatchId={providerMatchId}
          matchDetails={matchDetails}
        />
      ));

  /** ------------------------------------------------------
   *  TEAM → PLAYER ACCORDIONS
   * ------------------------------------------------------ */
  const renderTeamAccordions = () => {
    const teams = Object.keys(teamMap);
    if (!teams.length) return null;

    return teams.map((teamName) => {
      const playerMap = teamMap[teamName];
      const players = Object.keys(playerMap);

      return (
        <CustomAccordion
          key={teamName}
          panelId={`team-${teamName}`}
          titleText={teamName}
          accordionContent={players.map((playerName) => (
            <CustomAccordion
              key={playerName}
              panelId={`player-${playerName}`}
              titleText={playerName}
              accordionContent={renderMarkets(playerMap[playerName])}
            />
          ))}
        />
      );
    });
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

  const teamAccordions = renderTeamAccordions();
  const normalMarketComponents = renderMarkets(normalMarkets);

  if (!teamAccordions && !normalMarketComponents.length) {
    return <DataNotFound label={t('noMarketFound')} />;
  }

  return (
    <>
      {teamAccordions}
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
