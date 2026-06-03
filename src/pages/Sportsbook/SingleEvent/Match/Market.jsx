import React, { memo } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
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
  isOutright,
  isFirstMarket,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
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
    const isPlayerSpecifier = Array.isArray(parsedSpecifier)
      ? parsedSpecifier.some((spec) => spec?.name === 'player' && spec?.type === 'string')
      : false;

    const formattedOutcomes = mrkt?.outcome || [];
    const firstOutcome = formattedOutcomes?.[0];
    const isTeamBasedPlayerMarket =
      Boolean(firstOutcome?.team) && !notHasTeamPlayerProps.includes(matchDetails?.sportId);

    const isPlayerMarket = isPlayerSpecifier || isTeamBasedPlayerMarket;

    if (isPlayerMarket) {
      const playerMarketName = marketName;
      return (
        <Box
          key={`${index + marketName}`}
          mb={1}
          sx={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'flex-start' : 'center',
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderRadius: '8px',
            p: 1.2,
            gap: 1,
            width: '100%',
            minWidth: 0,
          }}
        >
          {/* Market Name Row */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              minWidth: 0,
              ...(!isMobile && { flex: 1 }),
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
                ...(!isMobile && {
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }),
              }}
            >
              {playerMarketName?.toLowerCase().replace(/\b\w/g, (char) => char?.toUpperCase())}
            </Typography>
          </Box>

          {/* Outcomes Row - Full Width */}
          <Box sx={{ width: isMobile ? '100%' : '50%', flexShrink: 0 }}>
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
              availableSelectionMap={availableSelectionMap}
              isPlayerProp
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
        isOutright={isOutright}
        isFirstMarket={isFirstMarket}
      />
    );
  });
};

export default memo(Market);
