/* eslint-disable no-restricted-syntax */
import i18next from 'i18next';
import dayjs from 'dayjs';
import { io } from 'socket.io-client';
import Decimal from 'decimal.js-light';
import { ODDS_FORMAT } from '@utils/constants';
import { getParsedJson, oddConvertor } from './sportsBookHelper';
// import { dashboardLiveMatchEvent, dashboardPreMatchEvent } from '../utils/socket.config';
import { currencyConversion } from './helper';
import { getAuthToken } from '../utils/tokenOps';
import { getLocalStorage } from '../utils/storage';
import notify from './notify.helpers';

const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

/**
 * Check if multiple bets are from the same match
 * @param {Array} bets - Array of bet objects
 * @returns {boolean} - Returns true if multiple bets are from the same match
 */
export const hasSameMatchBets = (bets = []) => {
  if (bets.length < 2) return false;

  const matchIds = bets.map((bet) => bet?.matchId);
  const uniqueMatchIds = new Set(matchIds);

  return uniqueMatchIds.size < matchIds.length;
};

export const formatMatchesData = (matches = []) => {
  if (!matches.length) return [];
  const tempMatches = [...matches];
  for (let count = 0; count < tempMatches.length; count += 1) {
    const match = tempMatches[count];
    match.marketsCount = match?.matchMarkets?.length || 0;
    const market = match?.matchMarkets?.[0] || null;
    if (market) {
      match.matchMarkets = market;
    }
  }
  return tempMatches;
};

export const formatTopMatchesData = (sports = []) => {
  if (!sports.length) return [];
  const sportMatches = [...sports];
  // const eventNames = [];
  sports.forEach((sport, index) => {
    const tempMatches = formatMatchesData(sport.matches);
    sportMatches[index].matches = tempMatches;
    // tempMatches.forEach((match) => {
    //   eventNames.push(
    //     `${ match?.isLive ? dashboardLiveMatchEvent : dashboardPreMatchEvent }/${ match?.sportId }${ match?.tournaments?.tournamentId }${ match?.matchId }`
    //   );
    // });
  });
  return { sportMatches };
  // return { sportMatches, eventNames };
};

export const formatPlaceBetData = (
  bets = [],
  isCombo = false,
  comboStake = '',
  selectedCurrencyId = 0,
  { activeWallet, activeFiatWallet, convertToCrypto } = {},
  totalOddsValue = null
) => {
  const payload = {
    selectedCurrencyId,
    bets: [],
  };

  if (!bets.length) return payload;

  const isSameGameMultiBet = bets?.some((b) => b?.isSameGameMulti);

  const getBetOdds = (bet = {}) => {
    if (bet?.odds || bet?.odd) return Number(bet?.odds ?? bet?.odd ?? 1);
    if (Array.isArray(bet?.cbLegs) && bet.cbLegs.length) {
      return bet.cbLegs.reduce((acc, leg) => acc * Number(leg?.odd ?? leg?.odds ?? 1), 1);
    }
    return 1;
  };

  const derivedTotalOdds = totalOddsValue || bets.reduce((acc, b) => acc * getBetOdds(b), 1);

  const formatStakeValue = (stakeAmount) => {
    const stakeNumber = Number(stakeAmount || 0);
    const convertedValue = convertToCrypto
      ? Number(
          currencyConversion({
            amount: stakeNumber,
            activeWallet,
            activeFiatWallet,
            convertToCrypto,
          }) || 0
        )
      : stakeNumber;

    return Number(convertedValue.toFixed(9));
  };

  const formatSelection = (bet = {}) => {
    const rawMatchMarketId = bet?.matchMarketId;
    const matchMarketId =
      rawMatchMarketId && !Number.isNaN(Number(rawMatchMarketId)) ? Number(rawMatchMarketId) : rawMatchMarketId;
    return {
      matchId: bet?.matchId,
      matchMarketId,
      outcomeType: bet?.outcomeType,
      specialBetValue: bet?.specialBetValue || '',
      providerOutcomeId: `${bet?.providerOutcomeId ?? ''}`,
      odd: Number(bet?.odds ?? bet?.odd ?? 0),
      sportId: `${bet?.sportId ?? ''}`,
      countryId: `${bet?.countryId ?? bet?.country?.countryId ?? bet?.Match?.countryId ?? ''}`,
      isLive: !!bet?.isLive,
      feedProvider: `${bet?.feedProvider ?? '1'}`,
      tournamentId: `${bet?.tournamentId ?? ''}`,
      homeTeamId: `${bet?.homeTeamId ?? ''}`,
      awayTeamId: `${bet?.awayTeamId ?? ''}`,
      homeTeam: `${bet?.homeTeam ?? ''}`,
      awayTeam: `${bet?.awayTeam ?? ''}`,
      matchTime: bet?.matchTime || bet?.matchDate || bet?.Match?.matchDate || bet?.match?.matchDate,
      matchScoreResult: bet?.matchScoreResult ?? '',
      messageNumber: bet?.messageNumber,
      providerMarketId: bet?.providerMarketId,
    };
  };

  const buildSelections = (bet = {}) => {
    if (!bet.status && !bet.betStatus) {
      throw new Error(i18next.t('SBhome.OUTCOME_LOCKED'));
    }

    if (bet?.isSameGameMulti && Array.isArray(bet?.cbLegs) && bet.cbLegs.length) {
      return bet.cbLegs.map((leg) => {
        const rawLegMatchMarketId = leg?.matchMarketId ?? bet?.matchMarketId;
        const legMatchMarketId =
          rawLegMatchMarketId && !Number.isNaN(Number(rawLegMatchMarketId))
            ? Number(rawLegMatchMarketId)
            : rawLegMatchMarketId;
        return {
          matchId: bet?.matchId,
          matchMarketId: legMatchMarketId,
          outcomeType: leg?.outcomeName || bet?.outcomeType,
          specialBetValue: leg?.specialBetValue || leg?.outcome?.specialBetValue || bet?.specialBetValue || '',
          providerOutcomeId: `${leg?.providerOutcomeId ?? leg?.outcome?.providerOutcomeId ?? bet?.providerOutcomeId ?? ''}`,
          odd: Number(leg?.odd ?? leg?.odds ?? bet?.odds ?? bet?.odd ?? 0),
          sportId: `${bet?.sportId ?? ''}`,
          countryId: `${bet?.countryId ?? ''}`,
          isLive: !!bet?.isLive,
          feedProvider: `${bet?.feedProvider ?? '1'}`,
          tournamentId: `${bet?.tournamentId ?? ''}`,
          homeTeamId: `${bet?.homeTeamId ?? ''}`,
          awayTeamId: `${bet?.awayTeamId ?? ''}`,
          homeTeam: `${bet?.homeTeam ?? ''}`,
          awayTeam: `${bet?.awayTeam ?? ''}`,
          matchTime: bet?.matchTime,
          matchScoreResult: bet?.matchScoreResult ?? '',
          messageNumber: leg?.messageNumber ?? bet?.messageNumber,
          providerMarketId: leg?.providerMarketId ?? bet?.providerMarketId,
        };
      });
    }

    return [formatSelection(bet)];
  };

  if (isCombo) {
    payload.bets.push({
      betType: isSameGameMultiBet ? 3 : 2,
      stake: formatStakeValue(comboStake),
      feedProvider: `${bets?.[0]?.feedProvider ?? '1'}`,
      totalOdds: Number(derivedTotalOdds || 0),
      selections: bets.flatMap((bet) => buildSelections(bet)),
    });
    return payload;
  }

  payload.bets = bets.map((bet) => ({
    betType: bet?.isSameGameMulti ? 3 : 1,
    stake: formatStakeValue(bet?.stake),
    providerMarketId: bet?.providerMarketId,
    feedProvider: `${bet?.feedProvider ?? '1'}`,
    ...(bet?.isSameGameMulti
      ? { totalOdds: Number(bet?.totalOdds ?? bet?.odds ?? bet?.odd ?? getBetOdds(bet) ?? derivedTotalOdds ?? 0) }
      : {}),
    selections: buildSelections(bet),
  }));

  return payload;
};

export const validateLimits = (
  { betStake = null, oddValue = null, winAmount = null },
  limits = {},
  oddFormat = ODDS_FORMAT.EU
) => {
  let error = '';

  if (oddValue !== null && Number(oddValue) < Number(limits?.minOdd)) {
    const minOdd = oddConvertor(oddFormat, Number(limits?.minOdd));
    error = `Acceptable Minimum Odd ${minOdd}`;
    return error;
  }
  if (oddValue !== null && Number(oddValue) > Number(limits?.maxOdd)) {
    // const maxOdd = oddConvertor(oddFormat, Number(limits?.maxOdd));
    // error = `Acceptable Maximum Odd  ${maxOdd}`;
    // return error;
  }

  if (betStake !== null && Number(betStake) > Number(limits?.maxBet)) {
    error = `Maximum Bet ${limits.maxBet}`;
    return error;
  }
  if (betStake !== null && Number(betStake) < Number(limits?.minBet)) {
    error = `Minimum Bet ${limits.minBet}`;
    return error;
  }
  if (winAmount !== null && Number(winAmount) > Number(limits?.maxWin)) {
    error = `Maximum Win ${limits.maxWin}`;
    return error;
  }
  return error;
};

export const validatePlaceBetData = (
  bets = [],
  isCombo = false,
  comboStake = 0,
  stakeError = '',
  potentialWin = 0,
  limits = {},
  isConnectionActive = true
) => {
  if (!isConnectionActive) {
    throw new Error(i18next.t('COMMON.ERROR'));
  }
  if (bets.length === 1) {
    if (!bets?.[0].stake || Number(bets?.[0].stake) <= 0 || bets?.[0].error) {
      if (bets?.[0].error) {
        throw new Error(bets?.[0].error);
      }
    }
    // // eslint-disable-next-line no-debugger
    // debugger
    // if (!bets?.[0].status || `${bets?.[0].betStatus}` !== '1' || bets?.[0].marketStatus !== 'active') {
    //   throw new Error('Selection include locked Bets');
    // }
    const winAmount = new Decimal(Number(bets?.[0]?.odds)).times(Number(bets?.[0].stake));
    const error = validateLimits(
      { betStake: bets?.[0].stake, oddValue: bets?.[0]?.odds, winAmount: Number(winAmount) },
      limits
    );
    if (error) {
      throw new Error(error);
    }
  }
  if (bets.length >= 2 && !isCombo) {
    const isSGM = bets?.some((b) => b?.isSameGameMulti);
    bets.forEach((item) => {
      if (LockStatus && !isSGM && (!item.status || `${item.betStatus}` !== '1' || item.marketStatus !== 'active')) {
        throw new Error('Selection include locked Bets');
      }
      if (!item.stake || Number(item.stake) <= 0 || item.error) {
        if (item.error) {
          throw new Error(item.error);
        }
        const error = validateLimits(
          { betStake: item.stake, oddValue: item?.odds, winAmount: Number(potentialWin) },
          limits
        );
        if (error) {
          throw new Error(error);
        }
      }
    });
  }
  if (bets.length >= 2 && isCombo) {
    const hasSgm = bets?.some((b) => b?.isSameGameMulti);
    const hasNonSgm = bets?.some((b) => !b?.isSameGameMulti);
    if (hasSgm && hasNonSgm) {
      throw new Error('Same Game Multi cannot be combined with other markets');
    }

    if (!comboStake || Number(comboStake) <= 0 || stakeError) {
      if (stakeError) {
        throw new Error(stakeError);
      }
    }
    const isSGM = hasSgm;
    bets.forEach((item) => {
      if (LockStatus && !isSGM && (!item.status || `${item.betStatus}` !== '1' || item.marketStatus !== 'active')) {
        throw new Error('Selection include locked Bets');
      }
      const error = validateLimits(
        { betStake: comboStake, oddValue: item?.odds, winAmount: Number(potentialWin) },
        limits
      );
      if (error) {
        throw new Error(error);
      }
    });
  }
};

export const getPossibleWinTotalOddsBetamount = (bets = [], isCombo = false, comboStake = 0) => {
  let betAmount = 0;
  let winAmount = 0;
  let totalOdds = 0;

  bets.forEach((item, index) => {
    const stake = Number(item.stake || 0);
    const odds = Number(item.odds);
    if (index === 0) {
      totalOdds = odds;
    } else {
      totalOdds = new Decimal(totalOdds).times(odds).toFixed(3);
    }
    if (!isCombo) {
      betAmount = new Decimal(betAmount).plus(stake);
      winAmount = new Decimal(winAmount).plus(stake === 0 ? 0 : new Decimal(Number(stake)).times(odds));
    }
  });
  if (isCombo) {
    betAmount = Number(comboStake || 0);
    winAmount = new Decimal(totalOdds).times(betAmount);
  }
  return { winAmount, betAmount, totalOdds };
};

export const validateBetAmountStake = (stakeAmount = 0) => {
  let error = '';
  const stake = Number(stakeAmount);
  if (!stake || stake < 1) {
    error = i18next.t('SBhome.MINIMUM_BET_AMOUNT_ERROR');
  }
  return error;
};

export const formatDateFilter = (datefilter) => {
  const currentDate = dayjs();
  let fromDate = null;
  let toDate = null;

  if (datefilter === 'ALL') {
    return {};
  }
  if (datefilter === 'TODAY') {
    fromDate = currentDate.format('YYYY-MM-DD');
    toDate = currentDate.format('YYYY-MM-DD');
  }
  if (datefilter === 'FOR_WEEK') {
    fromDate = currentDate.startOf('week').format('YYYY-MM-DD');
    toDate = currentDate.endOf('week').format('YYYY-MM-DD');
  }
  if (datefilter === 'FOR_MONTH') {
    fromDate = currentDate.startOf('month').format('YYYY-MM-DD');
    toDate = currentDate.endOf('month').format('YYYY-MM-DD');
  }
  return { toDate, fromDate };
};

export const joinRooms = ({ matches, liveSocket, preLiveSocket, liveEvent, preLiveEvent }) => {
  if (matches?.length) {
    const livematches = matches.filter((match) => match.isLive);
    const preLivematches = matches.filter((match) => !match.isLive);
    const liveEventNames = livematches.map((match) => {
      const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
      const eventName = match.isLive ? `$liveEventNames{ liveEvent }/${matchRoomId}` : `${preLiveEvent}/${matchRoomId}`;
      return eventName;
    });

    const preLiveEventNames = preLivematches.map((match) => {
      const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
      const eventName = match.isLive ? `${liveEvent}/${matchRoomId}` : `${preLiveEvent}/${matchRoomId}`;
      return eventName;
    });
    if (liveEventNames?.length) {
      liveSocket.emit('joinroom', liveEventNames);
    }
    if (preLiveEventNames?.length) {
      preLiveSocket.emit('joinroom', preLiveEventNames);
    }
  }
};

export function makeConnection({
  url = '',
  reconnectionAttempts = 10,
  forceNew = false,
  multiplex = false,
  transportWebsocket = false,
  isPrivate = false,
}) {
  const settings = {
    multiplex,
    reconnectionAttempts,
    forceNew,
  };
  const token = getAuthToken();
  if (isPrivate) {
    settings.extraHeaders = { 'access-token': token };
    settings.auth = { 'access-token': token };
  }
  if (transportWebsocket) {
    settings.transports = ['websocket'];
  }
  const socket = io(url, settings);

  return new Promise((resolve) => {
    try {
      socket.on('connect', () => {
        resolve(socket);
      });
    } catch (error) {
      throw new Error(error.message);
    }
  });
}

// export const updateMatchMarket = (currentMarkets = [], newMarkets = null) => {
//   let isMarketUpdated = false;
//   console.log(currentMarkets, newMarkets, 'newMarkets');
//   if (!newMarkets || !newMarkets?.market) {
//     return { tempMarkets: currentMarkets, isMarketUpdated };
//   }
//   const tempMarkets = [ ...currentMarkets ];
//   // for (let count = 0; count < newMarkets.length; count += 1) {
//   const newMarket = newMarkets;

//   // const currentMarketIndex = currentMarkets.findIndex(
//   //   (market) =>
//   //     compareInString(market?.matchMarket?.marketId, newMarket?.marketId) &&
//   //     compareInString(market?.matchMarket?.providerMarketId, newMarket?.market?.providerMarketId)
//   // );
//   let currentMarketIndex = -1;
//   for (let marketCount = 0; marketCount < currentMarkets.length; marketCount += 1) {
//     const market = currentMarkets[ marketCount ];
//     if (
//       `${ market?.matchMarket?.marketId }` === `${ newMarket?.marketId }` &&
//       `${ market?.matchMarket?.providerMarketId }` === `${ newMarket?.market?.providerMarketId }`
//     ) {
//       currentMarketIndex = marketCount;
//       break;
//     }
//   }
//   if (newMarket.market.providerMarketId === 1) {
//     console.log('1x2 update', newMarket);
//   }
//   if (currentMarketIndex !== -1) {
//     isMarketUpdated = true;
//     let currentMarket = currentMarkets[ currentMarketIndex ];
//     const currentOutcomes = [ ...currentMarket.outcome ];
//     const newOutcomes = newMarket?.outcomes || [];

//     for (let newOutCount = 0; newOutCount < newOutcomes.length; newOutCount += 1) {
//       const newOutcome = newOutcomes[ newOutCount ];
//       // const currentOutcomeIndex = currentMarket?.outcome?.findIndex(
//       //   (outcome) =>
//       //     compareInString(outcome?.providerOutcomeId, newOutcome?.providerOutcomeId) &&
//       //     compareInString(outcome?.outcomeId, newOutcome?.outcomeId) &&
//       //     compareInString(outcome?.specialBetValue, newOutcome?.specialBetValue)
//       // );
//       let currentOutcomeIndex = -1;
//       for (let oddCount = 0; oddCount < currentMarket?.outcome.length; oddCount += 1) {
//         const outcome = currentMarket?.outcome[ oddCount ];
//         if (
//           `${ outcome?.providerOutcomeId }` === `${ newOutcome?.providerOutcomeId }` &&
//           `${ outcome?.outcomeId }` === `${ newOutcome?.outcomeId }` &&
//           `${ outcome?.specialBetValue }` === `${ newOutcome?.specialBetValue }`
//         ) {
//           currentOutcomeIndex = oddCount;
//           break;
//         }
//       }

//       if (currentOutcomeIndex !== -1) {
//         currentOutcomes[ currentOutcomeIndex ] = {
//           ...currentOutcomes[ currentOutcomeIndex ],
//           ...newOutcome,
//         };
//       } else {
//         currentOutcomes.push(newOutcome);
//       }
//     }

//     currentMarket = {
//       ...currentMarket,
//       status: newMarket?.status,
//       isMarketActive: newMarket?.isMarketActive,
//       outcome: currentOutcomes,
//     };
//     tempMarkets[ currentMarketIndex ] = currentMarket;
//   } else {
//     isMarketUpdated = true;
//     tempMarkets.push({
//       matchMarketId: newMarket?.matchMarketId,
//       status: newMarket?.status,
//       isSettled: newMarket?.isSettled,
//       isMarketActive: newMarket?.isMarketActive,
//       matchMarket: {
//         marketId: newMarket?.marketId,
//         providerMarketId: newMarket?.market?.providerMarketId,
//         marketName: newMarket?.market?.marketName,
//         specifier: newMarket?.market?.specifier,
//         isLive: newMarket?.isLive,
//         outcome: newMarket?.outcomes || [],
//       },
//     });
//   }
//   // }
//   return { tempMarkets, isMarketUpdated };
// };

export const marketTransformer = (matchMarkets, page, isMatch = true) => {
  const rows = matchMarkets?.rows || [];
  const count = matchMarkets?.count || 0;
  const pageSize = matchMarkets?.pageSize || 4;
  const currentPage = page || 1;
  const totalPage = Math.ceil(count / pageSize);

  const tempMarket = {};
  const marketIds = [];
  const marketIdMap = {};

  // eslint-disable-next-line no-plusplus
  for (let i = 0; i < rows.length; i++) {
    const market = rows[i];
    const { matchMarketId, marketId, outcome = [], matchMarket } = market;
    let isPlayerMarket = false;
    if (matchMarket?.specifier) {
      const parsedMarketSpecifier = getParsedJson(matchMarket.specifier);

      if (Array.isArray(parsedMarketSpecifier)) {
        isPlayerMarket = parsedMarketSpecifier.some((spec) => spec?.name === 'player' && spec?.type === 'string');
      }
    }

    // For outrights (isMatch === false), never merge — each matchMarketId is a separate accordion
    const shouldMerge = isMatch && marketIdMap[marketId] && !isPlayerMarket;

    if (shouldMerge) {
      const existingKey = marketIdMap[marketId];
      // Merge outcomes
      tempMarket[existingKey].outcome = [...tempMarket[existingKey].outcome, ...outcome];
      // Add matchMarketId to array
      tempMarket[existingKey].matchMarketIds.push(matchMarketId);
    } else {
      if (isMatch) {
        marketIdMap[marketId] = matchMarketId;
      }
      tempMarket[matchMarketId] = {
        ...market,
        outcome: [...outcome],
        matchMarketIds: [matchMarketId],
      };
      marketIds.push(matchMarketId);
    }
  }

  // eslint-disable-next-line consistent-return
  return {
    markets: {
      matchesData: tempMarket,
      marketIds,
      count,
      pageSize,
      currentPage,
      totalPage,
    },
    marketIds,
  };
};
// export const updateTopAndTournamentEvents = (
//   data = {},
//   topMatches = false,
//   tournamentMatches = [],
//   topSportMatches = []
// ) => {
//   try {
//     const {
//       sportId = 0,
//       betStatus,
//       currentState,
//       isLive,
//       matchTime,
//       score,
//       matchScoreResult,
//       totalMarket,
//       matchMarkets = null,
//       tournamentId = 0,
//       matchId = 0,
//     } = data;

//     if (!topMatches) {
//       const tournamentIndex = tournamentMatches.findIndex(
//         (item) => compareInString(item.sportId, sportId) && compareInString(item.tournamentId, tournamentId)
//       );
//       if (tournamentIndex !== -1) {
//         const matchIndex = tournamentMatches[ tournamentIndex ].matches.findIndex((match) =>
//           compareInString(match?.matchId, matchId)
//         );
//         if (matchIndex !== -1) {
//           const tournament = JSON.parse(JSON.stringify(tournamentMatches[ tournamentIndex ]));
//           let markets = tournament.matches[ matchIndex ].matchMarkets;
//           const { tempMarkets, isMarketUpdated } = updateMatchMarket(markets, matchMarkets);
//           if (isMarketUpdated) {
//             markets = tempMarkets;
//           }
//           tournament.matches[ matchIndex ] = {
//             ...tournament.matches[ matchIndex ],
//             matchMarkets: markets,
//             betStatus,
//             currentState,
//             isLive,
//             matchTime,
//             score,
//             totalMarket,
//             ...(matchScoreResult ? { matchScoreResult } : {}),
//           };
//           return { tournament, tournamentIndex, sport: null };
//         }
//       }
//     }
//     if (topMatches) {
//       const sportIndex = topSportMatches.findIndex((item) => compareInString(item.sportId, sportId));
//       if (sportIndex !== -1) {
//         const matchIndex = topSportMatches[ sportIndex ].matches.findIndex((match) =>
//           compareInString(match?.matchId, matchId)
//         );
//         if (matchIndex !== -1) {
//           const sport = JSON.parse(JSON.stringify(topSportMatches[ sportIndex ]));
//           let markets = sport.matches[ matchIndex ].matchMarkets;
//           const { tempMarkets, isMarketUpdated } = updateMatchMarket(
//             sport.matches[ matchIndex ].matchMarkets,
//             matchMarkets
//           );
//           if (isMarketUpdated) {
//             markets = tempMarkets;
//           }
//           sport.matches[ matchIndex ] = {
//             ...sport.matches[ matchIndex ],
//             matchMarkets: markets,
//             betStatus,
//             currentState,
//             isLive,
//             matchTime,
//             score,
//             totalMarket,
//             ...(matchScoreResult ? { matchScoreResult } : {}),
//           };
//           return { tournament: null, sport, sportIndex };
//         }
//       }
//     }
//     return { tournament: null, sport: null };
//   } catch (error) {
//     return { tournament: null, sport: null };
//   }
// };

// export const updateBetslipOdds = (currentBets = [], newData = null) => {
//   const bets = [ ...currentBets ];
//   let updatedBets = false;
//   const newMarket = newData?.matchMarkets || null;
//   for (let betIndex = 0; betIndex < currentBets.length; betIndex += 1) {
//     const bet = currentBets[ betIndex ];
//     if (compareInString(bet.matchId, newData.matchId)) {
//       if (!compareInString(bet?.betStatus, newData?.betStatus)) {
//         bets[ betIndex ] = {
//           ...bets[ betIndex ],
//           betStatus: newData?.betStatus,
//         };
//         updatedBets = true;
//       }
//       if (newMarket) {
//         if (
//           compareInString(newMarket.matchMarketId, bet?.matchMarketId) &&
//           compareInString(newMarket.marketId, bet?.marketId)
//         ) {
//           const outcomes = newMarket?.outcomes;
//           if (outcomes?.length) {
//             const outcomeIndex = outcomes.findIndex(
//               (outcome) =>
//                 compareInString(outcome?.matchMarketId, bet?.matchMarketId) &&
//                 compareInString(outcome?.outcomeId, bet?.outcomeId) &&
//                 compareInString(outcome?.providerOutcomeId, bet?.providerOutcomeId) &&
//                 compareInString(outcome?.specialBetValue, bet?.specialBetValue)
//             );
//             if (outcomeIndex !== -1) {
//               const outcome = outcomes[ outcomeIndex ];
//               bets[ betIndex ] = {
//                 ...bets[ betIndex ],
//                 odds: outcome.odd,
//                 status: outcome.active,
//               };
//               updatedBets = true;
//             }
//           }
//         }
//       }
//     }
//   }
//   return { bets, updatedBets };
// };

// export const updateBetslipOdds = (currentBets = [], newOutcome = null) => {
//   const bets = [ ...currentBets ];
//   let betUpdated = false;
//   for (let betIndex = 0; betIndex < currentBets.length; betIndex += 1) {
//     const bet = { ...currentBets[ betIndex ] };
//     if (
//       newOutcome.matchId === bet.matchId &&
//       newOutcome.matchMarketId === bet.matchMarketId &&
//       newOutcome.marketId === bet.marketId &&
//       newOutcome.outcomeId === bet.outcomeId &&
//       newOutcome.providerOutcomeId === bet.providerOutcomeId &&
//       newOutcome.specialBetValue === bet.specialBetValue
//     ) {
//       bet.odds = newOutcome?.odd;
//       bet.status = newOutcome?.status;
//       bet.betStatus = newOutcome?.betStatus;
//       betUpdated = true;
//       break
//     }
//   }
//   return { bets, betUpdated };
// };

export const getOddData = (odd, socketData) => {
  if (socketData?.type === 'transition') {
    return { ...odd, marketStatus: 'inactive', status: false };
  }
  if (!socketData?.market && !socketData?.type) {
    return null;
  }
  const matchMarkets = socketData?.market;
  if (socketData?.type === 'betstop') {
    if (Number(socketData?.messageNumber || 0) < Number(odd?.messageNumber || 0)) {
      return null;
    }
    if (socketData.matchId !== odd.matchId) {
      return null;
    }
    if (socketData?.group === 'all') {
      return { ...odd, marketStatus: 'inactive', status: false, messageNumber: socketData?.messageNumber };
    }
    for (let marketCount = 0; marketCount < matchMarkets.length; marketCount += 1) {
      const newMarket = matchMarkets[marketCount];
      if (newMarket.match_market_id === odd.matchMarketId) {
        return { ...odd, marketStatus: newMarket?.status, status: false, messageNumber: socketData?.messageNumber };
      }
    }
  }
  if (socketData?.type !== 'betstop' && odd.matchId === socketData.matchId) {
    if (
      Number(odd.marketId) === Number(matchMarkets.marketId) &&
      Number(odd?.matchMarketId) === Number(matchMarkets.matchMarketId)
    ) {
      const outcomes = matchMarkets?.outcomes || [];
      for (let oddCount = 0; oddCount < outcomes.length; oddCount += 1) {
        const outcome = outcomes[oddCount];
        if (
          `${odd.outcomeId}` === `${outcome.outcomeId}`
          // `${odd.providerOutcomeId}` === `${outcome.providerOutcomeId}` &&
          // `${odd.specialBetValue}` === `${outcome.specialBetValue}`
        ) {
          if (Number(odd?.messageNumber || 0) <= Number(outcome?.messageNumber || 0)) {
            outcome.matchId = socketData.matchId;
            outcome.betStatus = socketData?.betStatus;
            outcome.marketStatus = matchMarkets?.status;
            outcome.marketId = matchMarkets.marketId;
            outcome.matchMarketId = matchMarkets.matchMarketId;
            outcome.messageNumber = Number(outcome?.messageNumber || 0);
            return outcome;
          }
          return null;
        }
      }
    }
  }
  return null;
};

export const getCryptoAndFiatWallets = (walletsData) => {
  const wallets = [];
  const fiatWallets = [];
  let activeFiatWallet = null;
  let activeWallet = null;
  const wallet = getLocalStorage('currency');
  if (walletsData?.length) {
    walletsData.forEach((item) => {
      if (item?.Currency?.type === 'fiat') {
        activeFiatWallet = item;
        if (item?.defaultUserCurrency) {
          activeWallet = item;
        }
        fiatWallets.push(item);
      } else {
        if (wallet && item?.Currency?.code === wallet?.Currency?.code) {
          activeWallet = item;
        }
        if (!wallet && item?.defaultUserCurrency) {
          activeWallet = item;
        }
        wallets.push(item);
      }
    });
  }
  return { activeWallet, activeFiatWallet, fiatWallets, wallets };
};

export const updateBetslipDataWithCurrency = ({
  activeWallet,
  activeFiatWallet,
  displayInFiat,
  totalWageredAmountState = null,
  potentialWinState = null,
  comboStakeState = null,
  betsState = null,
  // limitsState = null
}) => {
  let totalWageredAmount = totalWageredAmountState;
  let potentialWin = potentialWinState;
  let comboStake = comboStakeState;
  let bets = betsState;
  // const limits = limitsState

  if (totalWageredAmount) {
    totalWageredAmount =
      currencyConversion({
        amount: totalWageredAmount,
        activeWallet,
        activeFiatWallet,
        convertToCrypto: !displayInFiat,
      }).toFixed(9) || 0;
  }
  if (potentialWin) {
    potentialWin =
      currencyConversion({
        amount: potentialWin,
        activeWallet,
        activeFiatWallet,
        convertToCrypto: !displayInFiat,
      }).toFixed(9) || 0;
  }
  if (comboStake) {
    comboStake =
      currencyConversion({
        amount: comboStake,
        activeWallet,
        activeFiatWallet,
        convertToCrypto: !displayInFiat,
      }).toFixed(9) || 0;
  }
  if (bets) {
    bets = bets.map((bet) => {
      const stake =
        currencyConversion({
          amount: bet.stake,
          activeWallet,
          activeFiatWallet,
          convertToCrypto: !displayInFiat,
        }).toFixed(9) || 0;
      return { ...bet, stake };
    });
  }
  // if (limits) {
  //   limits.maxBet = currencyConversion({
  //     amount: limits.maxBet,
  //     activeWallet,
  //     activeFiatWallet,
  //     convertToCrypto: !displayInFiat,
  //   }).toFixed(9) || 0;
  //   limits.maxWin = currencyConversion({
  //     amount: limits.maxWin,
  //     activeWallet,
  //     activeFiatWallet,
  //     convertToCrypto: !displayInFiat,
  //   }).toFixed(9) || 0;
  //   limits.minBet = currencyConversion({
  //     amount: limits.minBet,
  //     activeWallet,
  //     activeFiatWallet,
  //     convertToCrypto: !displayInFiat,
  //   }).toFixed(9) || 0;
  // }
  return { totalWageredAmount, potentialWin, comboStake, bets };
};

export const notifyMtsMsg = (data) => {
  let msg = '';
  if (data.type === 'ticket-reply') {
    if (data?.mtsStatus === 'rejected') {
      msg = `Betslip ID ${data?.betSlipId || ''} has been rejected.`;
    } else {
      msg = `Bet Placed Successfully, Betslip ID ${data?.betSlipId || ''}`;
    }
  }
  if (data.type === 'cancel-reply') {
    if (data?.mtsStatus === 'rejected') {
      msg = `Betslip ID ${data?.betSlipId || ''} Cancellation Not Successful`;
    } else {
      msg = `Betslip ID ${data?.betSlipId || ''} has been Cancelled.`;
    }
  }
  notify(data?.mtsStatus === 'rejected' ? 'ERROR' : 'SUCCESS', msg, 'top-center', { toastId: data?.betSlipId });
};
