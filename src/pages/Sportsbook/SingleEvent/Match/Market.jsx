import React from 'react';
import { Box, Typography } from '@mui/material';
import MarketAccordian from './MarketAccordian';
import Outcomes from './Outcomes';
import { checkIs2Column, formatMarket, formatMarketName, getParsedJson } from '../../../../helpers/sportsBookHelper';
import i18n from '../../../../translation';
import { notHasTeamPlayerProps } from '../../shared/sportsConfig';

const Market = ({
  market,
  isLive,
  betStatus,
  providerMatchId,
  matchDetails,
  gridView,
  sliderView,
  selectView,
  isSameGameMulti,
  sameGameSelections,
  onSameGameToggle,
  isCbOddsLoading,
  availableSelectionMap,
}) => {
  const formattedMarkets = formatMarket(market);

  return formattedMarkets.map((mrkt, index) => {
    const outcomeSpecifier = mrkt?.outcome?.[mrkt.outcome.length - 1]?.specialBetValue || '';

    const { is2Column, specifier } = checkIs2Column(mrkt?.matchMarket?.specifier, mrkt.outcome.length);

    const marketName = formatMarketName(
      mrkt?.marketName?.en || mrkt?.matchMarket?.marketName?.[i18n.language],
      specifier?.[0] || null,
      outcomeSpecifier,
      matchDetails?.teams
    );

    const parsedSpecifier = getParsedJson(mrkt?.matchMarket?.specifier);
    const isPlayerMarket = Array.isArray(parsedSpecifier)
      ? parsedSpecifier.some((spec) => spec?.name === 'player' && spec?.type === 'string')
      : false;

    const formattedOutcomes = mrkt?.outcome || [];

    if (isPlayerMarket && !notHasTeamPlayerProps.includes(matchDetails?.sportId)) {
      const playerMarketName = marketName;
      return (
        <Box
          key={`${index + marketName}`}
          mb={1}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderRadius: '8px',
            p: 1.2,
            gap: 1,
            width: '100%',
            minWidth: 0,
          }}
        >
          {/* Left Column - Market Name */}
          <Box
            sx={{
              flex: '1 1 auto',
              minWidth: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 600,
                fontSize: '14px',
                color: '#fff',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              {playerMarketName?.toLowerCase().replace(/\b\w/g, (char) => char?.toUpperCase())}
            </Typography>
          </Box>

          {/* Right Column - Outcomes */}
          <Box
            sx={{
              flex: '0 0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              minWidth: 0,
            }}
          >
            <Outcomes
              isMarketActive={mrkt?.status === 'active'}
              market={mrkt}
              outcomes={formattedOutcomes}
              is2Column={is2Column}
              marketName={marketName}
              rawMarketName={mrkt?.matchMarket?.marketName}
              matches={matchDetails}
              isLive={isLive}
              betStatus={betStatus}
              gridView={gridView}
              sliderView={sliderView}
              selectView={selectView}
              isSameGameMulti={isSameGameMulti}
              sameGameSelections={sameGameSelections}
              onSameGameToggle={onSameGameToggle}
              isCbOddsLoading={isCbOddsLoading}
            />
          </Box>
        </Box>
      );
    }

    // Regular markets use accordian
    return (
      <MarketAccordian
        key={`${index + marketName}`}
        market={mrkt}
        isMarketActive={mrkt?.status === 'active'}
        isLive={isLive}
        betStatus={betStatus}
        is2Column={is2Column}
        marketName={marketName}
        rawMarketName={mrkt?.matchMarket?.marketName}
        matches={matchDetails}
        specifier={specifier}
        index={index}
        providerMatchId={providerMatchId}
        isSameGameMulti={isSameGameMulti}
        sameGameSelections={sameGameSelections}
        onSameGameToggle={onSameGameToggle}
        isCbOddsLoading={isCbOddsLoading}
        availableSelectionMap={availableSelectionMap}
      />
    );
  });
};

export default Market;
