/* eslint-disable react-refresh/only-export-components */
import React, { useEffect, useMemo, useState } from 'react';
import { Box, CircularProgress, Divider, Typography } from '@mui/material';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Market from './Market';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
// import BetslipError from '../../../../components/Common_UI/BetslipError';
import { getEventTeams, extractPlayerName } from '../../../../helpers/sportsBookHelper';
import {
  addOddToBetslip,
  clearOdds,
  setBetType,
  setOpenBetSlip,
  setTabValue,
} from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { getCbOddsStart, resetCbOdds } from '../../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import { openErrorToaster } from '../../../../network/interceptors/handlers/toaster.helpers';
import { notHasTeamPlayerProps, sgmSports } from '../../shared/sportsConfig';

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
  const dispatch = useDispatch();
  const store = useStore();
  const marketLoading = useSelector((state) => state?.sportsbook?.singleEvent?.marketLoading);
  const isLoadingMoreMarkets = useSelector((state) => state.sportsbook.singleEvent.isLoadingMoreMarkets);
  const isQuickBetOn = useSelector((state) => state?.sportsbook?.betslip?.quickBet);
  const sportIconMap = useSelector((state) => state?.sportsbook?.matches?.sportIconMap || {});
  const cbOdds = useSelector((state) => state?.sportsbook?.singleEvent?.cbOdds);
  const cbOddsLoading = useSelector((state) => state?.sportsbook?.singleEvent?.cbOddsLoading);
  // const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  /** ------------------------------------------------------
   *  TEAM → PLAYER → MARKETS (TEAM FROM OUTCOME)
   * ------------------------------------------------------ */

  const teamMap = {}; // teamName → playerMap
  const orderedSegments = []; // { type: 'normal', market } | { type: 'team', teamName }
  const seenTeams = new Set(); // track which teams already have a segment entry

  const filterOutcomesByCustomBet = (outcomes) => {
    if (categoryName?.toLowerCase() === 'same game multi') {
      return outcomes?.filter((outcome) => outcome?.customBet === true) || [];
    }
    return outcomes || [];
  };
  // hide player name {"En":""} in player props market accordion
  const hasValidPlayerName = (name) => {
    if (!name || typeof name !== 'string') return false;
    const trimmed = name.trim();
    if (!trimmed || trimmed === 'Unknown Player') return false;

    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (!parsed || typeof parsed !== 'object') return false;
        return Object.values(parsed).some((value) => typeof value === 'string' && value.trim());
      } catch (e) {
        return false;
      }
    }

    return true;
  };

  const { homeTeamName: htn, awayTeamName: atn } = getEventTeams(matchDetails?.teams);
  const urlParams = new URLSearchParams(window.location.search);
  const fromTab = urlParams.get('fromTab');
  const isOutright = String(fromTab) === '2';

  marketIds?.forEach((marketId) => {
    const market = singleEventMarket?.[marketId];
    if (!market) return;

    const filteredOutcomes = filterOutcomesByCustomBet(market?.outcome);
    if (!filteredOutcomes || filteredOutcomes.length === 0) return;

    // TEMP: Disable outright market hiding when all outcomes are inactive.
    // if (isOutright) {
    //   const hasAnyActiveOutcome = filteredOutcomes.some(
    //     (o) => o?.active === true || o?.active === 1 || o?.active === '1'
    //   );
    //   if (!hasAnyActiveOutcome) return;
    // }

    const isTeamBasedPlayerMarket =
      filteredOutcomes.some((o) => o?.team) && !notHasTeamPlayerProps.includes(matchDetails?.sportId);

    if (isTeamBasedPlayerMarket) {
      // Group outcomes by player so each accordion only shows that player's selections
      const playerOutcomeGroups = {};

      filteredOutcomes.forEach((out) => {
        if (!out?.team) return;
        const teamName = out.team === '1' ? htn : atn || 'Unknown Team';
        const playerName = extractPlayerName(out);
        if (!hasValidPlayerName(playerName)) return;
        const key = `${teamName}__${playerName}`;
        if (!playerOutcomeGroups[key]) {
          playerOutcomeGroups[key] = { teamName, playerName, outcomes: [] };
        }
        playerOutcomeGroups[key].outcomes.push({ ...out });
      });

      Object.values(playerOutcomeGroups).forEach(({ teamName, playerName, outcomes }) => {
        if (!teamMap[teamName]) teamMap[teamName] = {};
        if (!teamMap[teamName][playerName]) teamMap[teamName][playerName] = [];

        const clonedMarket = {
          ...market,
          outcome: outcomes,
        };

        teamMap[teamName][playerName].push(clonedMarket);

        // Record a segment entry for each team at its first occurrence position
        if (!seenTeams.has(teamName)) {
          seenTeams.add(teamName);
          orderedSegments.push({ type: 'team', teamName });
        }
      });
    } else {
      const marketWithFilteredOutcomes = {
        ...market,
        outcome: filteredOutcomes.map((o) => ({ ...o })),
      };
      orderedSegments.push({ type: 'normal', market: marketWithFilteredOutcomes });
    }
  });

  /** ------------------------------------------------------
   *  Market Renderer
   * ------------------------------------------------------ */
  // Temporary feature flag until backend sends `customBet`; flip to false to disable locally
  const customBetFeatureFlag = true;
  const isSameGameMultiCategory = categoryName?.toLowerCase() === 'same game multi';
  // Allow custom-bet multi-leg only inside the SGM category
  const isCustomBetEnabled = (customBetFeatureFlag || Boolean(matchDetails?.customBet)) && isSameGameMultiCategory;
  // Only the SGM category should use SGM interaction mode
  const isSameGameMulti = isSameGameMultiCategory;
  const MAX_SGM_SELECTIONS = 10;

  const [sameGameSelections, setSameGameSelections] = useState([]);
  const [availableSelectionMap, setAvailableSelectionMap] = useState(null);

  const buildAvailabilityMap = (availableSelectionMarkets = []) => {
    if (!Array.isArray(availableSelectionMarkets) || !availableSelectionMarkets.length) return null;

    const map = {};

    availableSelectionMarkets.forEach((item) => {
      const providerMarketId = item?.providerMarketId;
      const specifiers = item?.specifiers ?? '';
      if (!providerMarketId) return;

      const key = `${providerMarketId}__${specifiers}`;
      const outcomeIds = Array.isArray(item?.outcomes) ? item.outcomes : [];

      // Check if the market itself has conflict
      // const marketConflict = Boolean(item?.conflict);

      outcomeIds.forEach((o) => {
        const outId = o?.providerOutcomeId;
        if (outId === undefined || outId === null) return;
        if (!map[key]) map[key] = new Map();
        // Mark as conflict if either market or outcome has conflict
        map[key].set(String(outId), { conflict: Boolean(o?.conflict) });
      });
    });

    return map;
  };

  const triggerCbOdds = (selections = []) => {
    if (!selections.length) {
      dispatch(resetCbOdds());
      setAvailableSelectionMap(null);
      return;
    }

    const bets = selections
      .map((sel) => {
        const matchId = sel?.matchId || matchDetails?.matchId;
        if (!matchId || !sel?.matchMarketId || !sel?.outcomeId || !sel?.odd) return null;

        return {
          matchId: String(matchId),
          matchMarketId: sel.matchMarketId,
          outcomeId: sel.outcomeId,
          odd: String(sel.odd),
        };
      })
      .filter(Boolean);

    if (!bets.length) {
      dispatch(resetCbOdds());
      setAvailableSelectionMap(null);
      return;
    }

    dispatch(getCbOddsStart({ bets }));
  };

  useEffect(() => {
    if (!cbOdds) {
      setAvailableSelectionMap(null);
      return;
    }

    const availability = cbOdds?.availableSelectionMarkets || cbOdds?.data?.availableSelectionMarkets;
    setAvailableSelectionMap(buildAvailabilityMap(availability));
  }, [cbOdds]);

  const totalSgmOdds = useMemo(() => {
    const oddsValue = cbOdds?.odds ?? cbOdds?.data?.odds;
    if (oddsValue) return Number(oddsValue);
    if (!sameGameSelections.length) return 0;
    return sameGameSelections.reduce((acc, sel) => acc * Number(sel?.odd || 1), 1);
  }, [cbOdds, sameGameSelections]);

  const addCustomBetToBetslip = () => {
    if (!sameGameSelections.length) return;

    const { homeTeam, awayTeam, homeTeamName, awayTeamName } = getEventTeams(matchDetails?.teams);
    const primarySel = sameGameSelections[0];
    const combinedOdds = cbOdds?.odds ?? cbOdds?.data?.odds ?? totalSgmOdds ?? primarySel?.odd;
    const combinedProbability =
      cbOdds?.probablity ?? cbOdds?.probability ?? cbOdds?.data?.probablity ?? cbOdds?.data?.probability;
    const resolvedSportId = matchDetails?.sportId;
    const sportIconUrl = sportIconMap?.[String(resolvedSportId)];
    const tournamentName = matchDetails?.tournaments?.tournamentName || null;

    const betslipBets = store.getState()?.sportsbook?.betslip?.bets || [];
    const sgmBets = betslipBets.filter((b) => b.isSameGameMulti);
    const nonSgmBets = betslipBets.filter((b) => !b.isSameGameMulti);
    dispatch(clearOdds());
    sgmBets.forEach((bet) => dispatch(addOddToBetslip({ betDetails: bet })));
    nonSgmBets.forEach((bet) => dispatch(addOddToBetslip({ betDetails: bet })));

    const cbLegs = sameGameSelections.map((sel) => ({
      matchMarketId: sel?.matchMarketId,
      outcomeId: sel?.outcomeId,
      marketName: sel?.marketName,
      outcomeName: sel?.outcomeName,
      odd: sel?.odd,
      providerOutcomeId: sel?.outcome?.providerOutcomeId,
      specialBetValue: sel?.outcome?.specialBetValue,
      marketId: sel?.market?.marketId,
      rawMarketName: sel?.rawMarketName,
      rawOutcomeName: sel?.rawOutcomeName,
    }));

    dispatch(
      addOddToBetslip({
        betDetails: {
          countryId: matchDetails?.countryId || matchDetails?.country?.countryId,
          sportId: resolvedSportId,
          feedProvider: 1,
          outcomeType: 'Custom Bet',
          specialBetValue: primarySel?.outcome?.specialBetValue,
          tournamentId: matchDetails?.tournamentId,
          tournamentName,
          odds: combinedOdds,
          cbProbability: combinedProbability,
          providerOutcomeId: primarySel?.outcome?.providerOutcomeId,
          marketId: primarySel?.market?.matchMarket?.marketId,
          matchId: matchDetails?.matchId,
          matchMarketId: primarySel?.matchMarketId,
          matchMarketIds: sameGameSelections.map((s) => s.matchMarketId),
          homeTeamId: homeTeam?.team?.teamId,
          awayTeamId: awayTeam?.team?.teamId,
          homeTeam: homeTeamName,
          awayTeam: awayTeamName,
          outcomeId: primarySel?.outcomeId,
          marketName: primarySel?.marketName || 'Custom Bet',
          isLive,
          providerMatchId,
          matchTime: matchDetails?.matchDate,
          status: true,
          betStatus,
          marketStatus: primarySel?.market?.status,
          messageNumber: primarySel?.outcome?.messageNumber,
          providerMarketId: primarySel?.market?.matchMarket?.providerMarketId,
          sportIconUrl,
          isSameGameMulti: true,
          cbLegs,
          // Store raw multi-language data for language switching support
          homeTeamData: homeTeam?.team?.teamName || null,
          awayTeamData: awayTeam?.team?.teamName || null,
          marketNameData: primarySel?.rawMarketName || null,
          outcomeTypeData: null, // Custom bet doesn't need outcome type data
          tournamentNameData: tournamentName,
        },
      })
    );

    dispatch(setBetType({ isCombo: false }));
    dispatch(setTabValue(0));
    dispatch(setOpenBetSlip(true));
  };

  const handleToggleSameGameSelection = (sel) => {
    if (cbOddsLoading) return; // prevent multiple selections while CB odds request is in-flight
    if (!isSameGameMultiCategory) return;
    setSameGameSelections((prev) => {
      const exists = prev.find((item) => item.matchMarketId === sel.matchMarketId && item.outcomeId === sel.outcomeId);
      let nextSelections;

      if (exists) {
        nextSelections = prev.filter(
          (item) => item.matchMarketId !== sel.matchMarketId || item.outcomeId !== sel.outcomeId
        );
      } else if (prev.length >= MAX_SGM_SELECTIONS) {
        openErrorToaster({
          message:
            t('maxSGMSelectionsReached') || `Maximum ${MAX_SGM_SELECTIONS} selections allowed for Same Game Multi.`,
        });
        return prev;
      } else if (isCustomBetEnabled) {
        nextSelections = [...prev, sel];
      } else {
        // ensure only one per market when custom bet is disabled
        const withoutSameMarket = prev.filter((item) => item.matchMarketId !== sel.matchMarketId);
        nextSelections = [...withoutSameMarket, sel];
      }

      triggerCbOdds(nextSelections);
      return nextSelections;
    });
  };

  const handleClearSameGameSelections = () => {
    setSameGameSelections([]);
    setAvailableSelectionMap(null);
    dispatch(resetCbOdds());
  };

  const handleAddSameGameBet = () => {
    if (!sameGameSelections.length) return;
    addCustomBetToBetslip();
    handleClearSameGameSelections();
  };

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
          isSameGameMulti={isSameGameMulti}
          sameGameSelections={sameGameSelections}
          onSameGameToggle={handleToggleSameGameSelection}
          isCbOddsLoading={cbOddsLoading}
          availableSelectionMap={availableSelectionMap}
        />
      ));

  // Auto-build betslip for non-SGM categories as soon as CB odds are available
  useEffect(() => {
    if (isSameGameMultiCategory) return;
    if (!sameGameSelections.length) return;
    const oddsValue = cbOdds?.odds ?? cbOdds?.data?.odds;
    if (!oddsValue) return;
    addCustomBetToBetslip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSameGameMultiCategory, sameGameSelections, cbOdds]);

  /** ------------------------------------------------------
   *  TEAM → PLAYER ACCORDION (renders a single team)
   * ------------------------------------------------------ */
  const renderTeamAccordion = (teamName) => {
    const playerMap = teamMap[teamName];
    if (!playerMap) return null;
    const players = Object.keys(playerMap);

    return (
      <CustomAccordion
        key={teamName}
        panelId={`team-${teamName}`}
        titleText={teamName}
        defaultExpanded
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
  };

  /** ------------------------------------------------------
   *  Render all segments in API ordering
   * ------------------------------------------------------ */
  const renderOrderedSegments = () => {
    let firstNormalMarketRendered = false;
    return orderedSegments.map((segment, idx) => {
      if (segment.type === 'team') {
        return renderTeamAccordion(segment.teamName);
      }
      // normal market
      const m = segment.market;
      if (!m?.outcome?.length) return null;
      const isFirstMarket = !firstNormalMarketRendered;
      firstNormalMarketRendered = true;
      return (
        <Market
          key={m.matchMarketId || idx}
          market={m}
          isMarketActive={m?.status === 'active'}
          isLive={isLive}
          betStatus={betStatus}
          providerMatchId={providerMatchId}
          matchDetails={matchDetails}
          isSameGameMulti={isSameGameMulti}
          sameGameSelections={sameGameSelections}
          onSameGameToggle={handleToggleSameGameSelection}
          isCbOddsLoading={cbOddsLoading}
          availableSelectionMap={availableSelectionMap}
          isOutright={isOutright}
          isFirstMarket={isFirstMarket}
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
  // commented SGM
  if (categoryName === 'Same Game Multi' && !sgmSports.includes(matchDetails?.sportId)) {
    return <DataNotFound label={t('comingSoon')} />;
  }

  const hasTeamAccordions = Object.keys(teamMap).length > 0;
  const hasNormalMarkets = orderedSegments.some((s) => s.type === 'normal');

  // if (marketIds && marketIds.length > 0 && !teamAccordions && !normalMarketComponents.length) {
  //   return <DataNotFound label={t('noMarketFound')} />;
  // }
  if (
    (marketIds && marketIds.length > 0 && !hasTeamAccordions && !hasNormalMarkets) ||
    ((!marketIds || marketIds.length === 0) && !marketLoading)
  ) {
    return <DataNotFound label={t('noMarketFound')} />;
  }

  if (!marketIds || marketIds.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="150px">
        <ThreeDotLoader />
      </Box>
    );
  }

  return (
    <>
      {isSameGameMultiCategory && (
        <CustomAccordion
          panelId="sgm-panel"
          titleText={`${t('totalOdds') || 'Total Odds'}: ${totalSgmOdds}`}
          titleSx={{ alignContent: 'center' }}
          defaultExpanded={!!sameGameSelections.length}
          disabled={!sameGameSelections.length}
          tableContent={
            <Box display="flex" flexDirection="column" gap={1} alignItems="flex-end">
              <Box display="flex" gap={1} justifyContent="flex-end" alignItems="center">
                <CustomButton
                  buttonType="secondary"
                  onClick={handleAddSameGameBet}
                  disabled={sameGameSelections.length < 2 || isQuickBetOn}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  {t('addBet') || 'Add Bet'}
                </CustomButton>
                <CustomButton
                  buttonType="quaternary"
                  onClick={handleClearSameGameSelections}
                  disabled={!sameGameSelections.length}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  {t('clearAll') || 'Clear All'}
                </CustomButton>
              </Box>
              {isQuickBetOn && (
                //  <BetslipError
                //   variant="error"
                //   message={t('disableQuickBetToAccessSGM') || 'Disable QuickBet to access Same Game Multi.'}
                // />
                <Typography variant="body2" color="warning.main" textAlign="right">
                  {t('disableQuickBetToAccessSGM') || 'Disable QuickBet to access Same Game Multi.'}
                </Typography>
              )}
              {sameGameSelections.length >= MAX_SGM_SELECTIONS && (
                //  <BetslipError
                //   variant="error"
                //   message={
                //     t('maxSGMSelectionsReached') ||
                //     `Maximum ${MAX_SGM_SELECTIONS} selections allowed for Same Game Multi.`
                //   }
                // />
                <Typography variant="body2" color="error.main" textAlign="right">
                  {t('maxSGMSelectionsReached') ||
                    `Maximum ${MAX_SGM_SELECTIONS} selections allowed for Same Game Multi.`}
                </Typography>
              )}
            </Box>
          }
          accordionContent={
            <Box display="flex" flexDirection="column" gap={1}>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
              {sameGameSelections.length ? (
                sameGameSelections.map((sel) => (
                  <Box
                    key={`${sel.matchMarketId}-${sel.outcomeId}`}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      borderRadius: '8px',
                      p: 1,
                    }}
                  >
                    <Box display="flex" flexDirection="column" gap={0.3}>
                      <Typography variant="subtitle2">{sel.marketName}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {sel.outcomeName}
                      </Typography>
                    </Box>
                    <Typography variant="subtitle1">{Number(sel.odd).toFixed(2)}</Typography>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  {t('noSelections') || 'No selections yet.'}
                </Typography>
              )}
            </Box>
          }
        />
      )}

      {renderOrderedSegments()}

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
