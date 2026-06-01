import {
  addOddToBetslip,
  placeQuickBetStart,
  removeOddfromBetslip,
} from '../redux-saga/sportsbook/betslip/betslip.redux';
import store from '../store/store';
import { navigateTo, toggleLoginModal } from '../redux-saga/UI/UI.redux';
import { addOrRemoveGameStart } from '../redux-saga/casino/favorite/favorite.redux';
import { favoriteMatchStart } from '../redux-saga/sportsbook/favorite/favorite.redux';
import { getEventTeams, getTypeEn } from './sportsBookHelper';

export const addOrRemoveToBetslip = (
  odd,
  match,
  oddMarket,
  oddName,
  marketName,
  isMobile,
  providerMatchId,
  isActive = false,
  isLive = false
) => {
  const { awayTeam, homeTeam, homeTeamName, awayTeamName } = getEventTeams(match?.teams);
  const state = store.getState();
  const resolvedSportId = match?.sportId;
  let sportIconFromStore = state?.sportsbook?.matches?.sportIconMap?.[String(resolvedSportId)];
  if (!sportIconFromStore && (String(resolvedSportId) === '176' || String(resolvedSportId) === '1')) {
    sportIconFromStore = 'https://betski-stage-storage.s3.us-east-1.amazonaws.com/sports/pC0xhP21gT.svg';
  }
  const sportIconUrl = sportIconFromStore || '';
  const resolveFirstDefined = (...values) =>
    values.find((value) => value !== undefined && value !== null && value !== '');
  const tournamentName =
    match?.tournaments?.tournamentName || match?.tournamentName || match?.tournament?.tournamentName || null;
  const resolvedCountryId = resolveFirstDefined(match?.countryId, match?.country?.countryId, match?.Match?.countryId);
  const resolvedMatchTime = resolveFirstDefined(
    match?.matchDate,
    match?.matchTime,
    match?.startTime,
    match?.Match?.matchDate
  );
  const resolvedMatchMarketId = resolveFirstDefined(
    odd?.matchMarketId,
    oddMarket?.matchMarketId,
    oddMarket?.matchMarket?.marketId,
    oddMarket?.marketId
  );
  const resolvedProviderMarketId = resolveFirstDefined(
    oddMarket?.matchMarket?.providerMarketId,
    oddMarket?.providerMarketId,
    odd?.providerMarketId
  );
  const resolvedProviderMatchId = resolveFirstDefined(
    providerMatchId,
    match?.providerMatchId,
    match?.Match?.providerMatchId
  );
  const betDetails = {
    countryId: resolvedCountryId,
    sportId: resolvedSportId,
    feedProvider: 1,
    outcomeType: oddName || getTypeEn(odd?.type),
    specialBetValue: odd?.specialBetValue,
    tournamentId: match?.tournamentId,
    tournamentName,
    odds: odd?.odd,
    providerOutcomeId: odd?.providerOutcomeId,
    marketId: oddMarket?.matchMarket?.marketId,
    matchId: match?.matchId,
    matchMarketId: resolvedMatchMarketId,
    matchMarketIds: oddMarket?.matchMarketIds,
    homeTeamId: homeTeam?.team?.teamId,
    awayTeamId: awayTeam?.team?.teamId,
    homeTeam: homeTeamName,
    awayTeam: awayTeamName,
    outcomeId: odd?.outcomeId,
    marketName,
    isLive,
    providerMatchId: resolvedProviderMatchId,
    matchTime: resolvedMatchTime,
    matchScoreResult: '',
    status: odd?.active,
    betStatus: match?.betStatus,
    marketStatus: oddMarket?.status,
    messageNumber: odd?.messageNumber,
    providerMarketId: resolvedProviderMarketId,
    sportIconUrl,
    // Store raw multi-language data for language switching support
    homeTeamData: homeTeam?.team?.teamName || null,
    awayTeamData: awayTeam?.team?.teamName || null,
    marketNameData: oddMarket?.marketName || oddMarket?.matchMarket?.marketName || null,
    outcomeTypeData: odd?.marketOutcome?.outcomeName || odd?.type || null,
    tournamentNameData: tournamentName,
  };

  const betslipState = state.sportsbook.betslip;
  const isLoggedIn = state.user.isLoggedIn;
  if (betslipState.quickBet) {
    if (isLoggedIn) {
      store.dispatch(placeQuickBetStart({ bet: { ...betDetails, stake: Number(betslipState?.applyBetAmount) } }));
    } else {
      store.dispatch(toggleLoginModal());
    }
  } else if (isActive) {
    store.dispatch(removeOddfromBetslip({ betDetails, isMobile }));
  } else {
    store.dispatch(addOddToBetslip({ betDetails, isMobile }));
  }
};

export const navigateToPage = (route = '', data = null, navigate = null, replace = false) => {
  if (!route) return;
  let transformRoute = route;
  if (data) {
    const filteredEntries = Object.entries(data).filter(([, value]) => value !== undefined && value !== null);
    if (filteredEntries.length > 0) {
      transformRoute += '?';
      filteredEntries.forEach(([key, value], index) => {
        transformRoute += `${key}=${value}${index !== filteredEntries.length - 1 ? '&' : ''}`;
      });
    }
  }
  if (navigate) {
    navigate(transformRoute, replace ? { replace } : {});
  } else {
    store.dispatch(navigateTo(transformRoute));
  }
};

export const toggleCasinoGameFavBtn = (isLoggedIn, gameId) => {
  if (!isLoggedIn) {
    store.dispatch(toggleLoginModal());
    return;
  }
  store.dispatch(
    addOrRemoveGameStart({
      casinoGameId: gameId,
    })
  );
};

export const toggleSportsbookMatchFavBtn = (isLoggedIn, matchId) => {
  if (!isLoggedIn) {
    store.dispatch(toggleLoginModal());
    return;
  }
  store.dispatch(
    favoriteMatchStart({
      matchId: Number(matchId),
    })
  );
};
