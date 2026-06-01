/* eslint-disable no-continue */
import i18next from 'i18next';
import dayjs from 'dayjs';
import isTommorow from 'dayjs/plugin/isTomorrow';
import isToday from 'dayjs/plugin/isToday';
import { ODDS_FORMAT } from '@utils/constants';
import Decimal from 'decimal.js-light';
import logging from '../utils/Logging';
import i18n from '../translation';
// import logging from '../utils/Logging';

export const safeDivide = (numerator, denominator, fallback = '-') => {
  const denom = Number(denominator);
  if (!Number.isFinite(denom) || denom === 0) return fallback;
  return numerator.dividedBy(denom);
};

export const safeDenom = (decimalVal, subtractVal, fallback = '-') => {
  const denom = decimalVal.minus(subtractVal);
  if (denom.isZero() || !denom.isFinite()) return fallback;
  return denom;
};

export const normalizePlayerName = (name) => {
  if (!name) return 'Unknown Player';
  const trimmed = name.trim();
  if (trimmed.includes(',')) {
    const parts = trimmed
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length >= 2) return `${parts[1]} ${parts[0]}`;
  }
  return trimmed;
};

export const extractPlayerName = (outcome) => {
  if (!outcome) return 'Unknown Player';

  const sbv = outcome.specialBetValue;
  if (sbv && sbv.includes('player=')) {
    const values = Object.fromEntries(sbv.split('|').map((v) => v.split('=')));
    if (values.player) return normalizePlayerName(values.player);
  }

  const typeValue = outcome.type;
  if (typeValue) {
    let typeObj = typeValue;
    if (typeof typeObj === 'string') {
      try {
        typeObj = JSON.parse(typeObj);
      } catch (e) {
        typeObj = null;
      }
    }

    const nameStr = typeObj?.en || typeObj?.default || null;
    if (typeof nameStr === 'string') {
      const match = nameStr.match(/^[^0-9+]+/);
      if (match && match[0].trim()) return normalizePlayerName(match[0]);
    }

    if (typeof typeValue === 'string') {
      const fallbackMatch = typeValue.match(/^[^0-9+]+/);
      if (fallbackMatch && fallbackMatch[0].trim()) return normalizePlayerName(fallbackMatch[0]);
    }
  }

  return 'Unknown Player';
};

// setnr=2|hcp=-1.5
export const getTypeEn = (type) => {
  if (typeof type === 'string') {
    try {
      const parsed = JSON.parse(type);
      return parsed?.[i18n.language] || parsed?.en || '';
    } catch (e) {
      return '';
    }
  }
  return type?.[i18n.language] || type?.en || '';
};
export const getParsedJson = (obj) => {
  if (typeof obj === 'string') {
    try {
      const parsed = JSON.parse(obj);
      return parsed || '';
    } catch (e) {
      return '';
    }
  }
  return obj || '';
};

export const getSpecialBetValue = (specialBetValue = '') => {
  const specialArr = [];
  if (!specialBetValue) {
    return '';
  }
  const splitedData = specialBetValue?.split('|');
  for (let specialCount = 0; specialCount < splitedData.length; specialCount += 1) {
    const specialBet = splitedData[specialCount];
    let specialName = '';
    let extractValue = false;
    let specialValue = '';
    for (let count = 0; count < specialBet.length; count += 1) {
      const str = specialBet[count];
      if (!extractValue && str !== '=') {
        specialName += str;
      }
      if (str === '=') {
        extractValue = true;
        continue;
      }
      if (extractValue) {
        specialValue += str;
      }
    }
    specialArr.push({ name: specialName, value: specialValue });
  }
  return specialArr;
};

// eslint-disable-next-line default-param-last
export const getOddName = (teams, name = '', specialBetValue = '', is2Column = false, gridView) => {
  let oddName = name;
  // const teamName = teams?.some((t) => t.type === 'home') ? [...teams].sort((a) => (a.type === 'home' ? -1 : 1)) : teams;
  const homeTeam = teams?.find((t) => t.type === 'home');
  const awayTeam = teams?.find((t) => t.type === 'away');
  const specialArr = getSpecialBetValue(specialBetValue);
  if (is2Column && specialArr.length === 0) {
    oddName = oddName.replaceAll(
      '{$competitor1}',
      homeTeam?.team?.teamName?.[i18next.language] || homeTeam?.team?.teamName?.en || '1'
    );
    oddName = oddName.replaceAll(
      '{$competitor2}',
      awayTeam?.team?.teamName?.[i18next.language] || awayTeam?.team?.teamName?.en || '2'
    );
    oddName = oddName.replaceAll('{', '');
    oddName = oddName.replaceAll('}', '');
    return oddName;
  }
  if (is2Column) {
    if (!name || !specialBetValue || typeof name !== 'string' || typeof specialBetValue !== 'string') return '';
    for (let specialCount = 0; specialCount < specialArr.length; specialCount += 1) {
      // eslint-disable-next-line prefer-const
      let { name: specialName, value } = specialArr[specialCount];
      if (specialName === 'hcp') {
        // if (Number(value) < 0) {
        //   value = Number(value) * -1;
        // }
        oddName = oddName.replaceAll('{+hcp}', `${value}`).replaceAll('{-hcp}', `${-1 * value}`);
        // const oddNameIndex = oddName.indexOf(specialName);
        // if (oddNameIndex !== -1) {
        //   const symbol = oddName?.[oddNameIndex - 1];
        //   const replaceSymbol = symbol === '+' ? '+' : symbol === '-' ? '-' : '';
        //   if (replaceSymbol) {
        //     oddName = gridView
        //       ? `${replaceSymbol}${value}`
        //       : oddName.replace(`{${replaceSymbol}hcp}`, `${`${value}` === '0' ? '' : replaceSymbol}${value}`);
        //   } else {
        //     oddName = gridView ? `${value}` : oddName.replace(`{hcp}`, `${value}`);
        //   }
        // }
        if (gridView) {
          const match = oddName.match(/\(([-+]?\d*\.?\d+)\)/);
          if (match) {
            oddName = match[1]; // removed ()
          }
        }
      }
      if (oddName.includes(`over {${specialName}}`) && gridView) {
        oddName = oddName.replace(`over {${specialName}}`, value);
      } else if (oddName.includes(`under {${specialName}}`) && gridView) {
        oddName = oddName.replace(`under {${specialName}}`, value);
      } else {
        oddName = oddName.replace(`{${specialName}}`, value);
      }
    }
  } else if (oddName.includes('hcp')) {
    const splitValue = specialBetValue?.split('=')?.[1];
    oddName = gridView ? `${splitValue}` : oddName.replace(`{hcp}`, `${splitValue}`);
    if (oddName.toLowerCase().includes('draw')) {
      oddName = gridView ? `${splitValue}` : oddName.replace(/\bdraw\b\s*/gi, '').trim();
    }
  } else {
    for (let specialCount = 0; specialCount < specialArr.length; specialCount += 1) {
      const { name: specialName, value } = specialArr[specialCount];
      oddName = oddName.replace(specialName, value);
    }
  }
  oddName = gridView
    ? oddName.replaceAll('{$competitor1}', '')
    : oddName.replaceAll(
        '{$competitor1}',
        homeTeam?.team?.teamName?.[i18next.language] || homeTeam?.team?.teamName?.en || '1'
      );
  oddName = gridView
    ? oddName.replaceAll('{$competitor2}', '')
    : oddName.replaceAll(
        '{$competitor2}',
        awayTeam?.team?.teamName?.[i18next.language] || awayTeam?.team?.teamName?.en || '2'
      );
  // oddName = gridView ? oddName.replaceAll('{draw}', '') : oddName

  oddName = oddName.replaceAll('{', '');
  oddName = oddName.replaceAll('}', '');
  return oddName;
};

export const groupOddsData = (odds) => {
  const oddsObj = {};
  for (let count = 0; count < odds.length; count += 1) {
    const outcome = odds[count];
    if (oddsObj[outcome.specialBetValue]) {
      oddsObj[outcome.specialBetValue].push(outcome);
    } else {
      oddsObj[outcome.specialBetValue] = [outcome];
    }
    oddsObj[outcome.specialBetValue].sort((odd1, odd2) => +odd1.providerOutcomeId - +odd2.providerOutcomeId);
  }
  return oddsObj;
};

export const getFormattedOutcomes = (outcomes = [], is2Column = false, extraMarket = false, specifier = null) => {
  if (!Array.isArray(outcomes) || outcomes.length === 0) return [];

  let formattedOutcomes = [];

  if (is2Column) {
    const oddsObj = groupOddsData(outcomes);
    const sortedKeys = Object.keys(oddsObj).sort((ele1, ele2) => {
      const oddName1 = parseFloat(ele1.split('=')[1]);
      const oddName2 = parseFloat(ele2.split('=')[1]);

      if (Number.isNaN(oddName1) || Number.isNaN(oddName2)) {
        return ele2.localeCompare(ele1);
      }

      return oddName2 - oddName1;
    });

    sortedKeys.forEach((key) => {
      formattedOutcomes.unshift(oddsObj[key]);
    });
  } else if (
    (specifier?.name || specifier?.[0]?.name) === 'hcp' &&
    (specifier?.type || specifier?.[0]?.type) === 'string'
  ) {
    const oddsObj = groupOddsData(outcomes);
    formattedOutcomes = Object.values(oddsObj);
    formattedOutcomes = formattedOutcomes.sort((ele1, ele2) => {
      const getSpecifierValue = (ele) => {
        const val = ele?.outcome?.[0]?.specialBetValue || '';
        const spec = val.includes('|') ? val.split('|')?.[1]?.split('=')?.[1] : val.split('=')?.[1];
        return spec || '0';
      };

      const outcome1Specifier = getSpecifierValue(ele1);
      const outcome2Specifier = getSpecifierValue(ele2);
      // const outcome1Specifier = ele1?.[0]?.specialBetValue?.split('=')?.[1] || 1;
      // const outcome2Specifier = ele2?.[0]?.specialBetValue?.split('=')?.[1] || 0;
      if (outcome1Specifier?.includes(':') && outcome2Specifier?.includes(':')) {
        const [aFirst, aSecond] = outcome1Specifier.split(':').map(Number);
        const [bFirst, bSecond] = outcome2Specifier.split(':').map(Number);
        return aFirst - bFirst || aSecond - bSecond;
      }
      return outcome1Specifier - outcome2Specifier;
    });
  } else {
    formattedOutcomes = [...outcomes].sort((ele1, ele2) => {
      const oddName1 = getTypeEn(ele1?.type);
      const oddName2 = getTypeEn(ele2?.type);

      if (oddName1?.includes(':') && oddName2?.includes(':')) {
        const [aFirst, aSecond] = oddName1.split(':').map(Number);
        const [bFirst, bSecond] = oddName2.split(':').map(Number);

        return aFirst - bFirst || aSecond - bSecond;
      }

      const provider1 = ele1?.providerOutcomeId || '';
      const provider2 = ele2?.providerOutcomeId || '';

      const isPlayer1 = provider1.startsWith('sr:player:');
      const isPlayer2 = provider2.startsWith('sr:player:');
      const isExactGoals1 = provider1.startsWith('sr:exact_goals');
      const isExactGoals2 = provider2.startsWith('sr:exact_goals');

      if (isPlayer1 && isPlayer2) {
        return (ele1?.odd ?? 0) - (ele2?.odd ?? 0);
      }

      if (isExactGoals1 && isExactGoals2) {
        const num1 = parseFloat(oddName1);
        const num2 = parseFloat(oddName2);

        return num1 - num2;
      }

      return +ele1.providerOutcomeId - +ele2.providerOutcomeId;
    });
    formattedOutcomes = [formattedOutcomes];
  }

  if (!extraMarket) {
    formattedOutcomes = formattedOutcomes[0] || [];
  }
  return formattedOutcomes;
};

const getNameValuePairs = (data) => {
  const finalData = [];

  // if (data.includes('|')) {
  const splittedData = data.split('|');
  splittedData.forEach((item) => {
    const [key, value] = item.split('=');
    if (key && value && !key.includes('sr')) {
      finalData.push({
        name: key,
        value,
      });
    }
  });
  // }
  return finalData;
};

// eslint-disable-next-line no-unused-vars, default-param-last
export const formatMarketName = (marketName = '', parsedMarketSpecifier = null, outcomeSpecifier = null, teams) => {
  if (!marketName) {
    return '';
  }
  let tempMarketName = marketName;
  if (typeof marketName === 'object' && marketName !== null) {
    tempMarketName = marketName[i18next.language] || marketName.en || '';
  }

  if (!tempMarketName) {
    return '';
  }
  if (tempMarketName.includes('competitor')) {
    const homeTeam = teams?.find((t) => t.type === 'home');
    const awayTeam = teams?.find((t) => t.type === 'away');
    tempMarketName = tempMarketName.replaceAll(
      '{$competitor1}',
      homeTeam?.team?.teamName?.[i18next.language] || homeTeam?.team?.teamName?.en || '1'
    );
    tempMarketName = tempMarketName.replaceAll(
      '{$competitor2}',
      awayTeam?.team?.teamName?.[i18next.language] || awayTeam?.team?.teamName?.en || '2'
    );
  }
  const marketSpecifier = getParsedJson(parsedMarketSpecifier) || null;

  if (marketSpecifier && marketSpecifier?.name === 'hcp' && marketSpecifier?.type === 'string') {
    tempMarketName = tempMarketName.replaceAll('{hcp}', 'line');
  } else if (marketSpecifier && marketSpecifier?.name === 'variant' && marketSpecifier?.type === 'variable_text') {
    // const splitedSpecifier = outcomeSpecifier?.split(':');
    tempMarketName = `${tempMarketName}`;
    // tempMarketName = tempMarketName.replaceAll('[{score}]', 'line');
  } else if (outcomeSpecifier) {
    const keyValueData = getNameValuePairs(outcomeSpecifier);
    if (keyValueData.length) {
      keyValueData.forEach((item) => {
        tempMarketName = tempMarketName.replaceAll(`{${item.name}}`, item.value);
        tempMarketName = tempMarketName.replaceAll(`{!${item.name}}`, item.value);
        tempMarketName = tempMarketName.replaceAll(`{%${item.name}}`, item.value);
        if (item.name === 'hcp') {
          const numericValue = Number(item.value);
          if (!Number.isNaN(numericValue)) {
            tempMarketName = tempMarketName.replaceAll('{+hcp}', `${numericValue}`);
            tempMarketName = tempMarketName.replaceAll('{-hcp}', `${-1 * numericValue}`);
          }
        }
      });
    }
  }
  // tempMarketName = tempMarketName.replaceAll('{', '')
  // tempMarketName = tempMarketName.replaceAll('}', '')
  // const { specialName, specialValue } = getSpecialBetValue(outcomeSpecifier) || '';

  // const specifierIndex = tempMarketName.indexOf(specialName);

  // if (specifierIndex !== -1) {
  //   const symbol = tempMarketName?.[ specifierIndex - 1 ];
  //   const replaceSymbol = symbol === '!' ? '!' : symbol === '%' ? '%' : '';
  //   if (replaceSymbol) {
  //     tempMarketName = tempMarketName.replace(`{${ replaceSymbol }${ specialName }}`, specialValue);
  //   } else {
  //     tempMarketName = tempMarketName.replace(`{${ specialName }}`, specialValue);
  //   }
  // }

  return tempMarketName;
};

export const getParamData = (data = {}) => {
  try {
    return JSON.parse(data);
  } catch {
    return {};
  }
};

export const getMatchTime = (matchTime = '') => {
  if (!matchTime) {
    return {
      matchDate: '',
      dayString: '',
    };
  }
  dayjs.extend(isTommorow);
  dayjs.extend(isToday);
  const todaysDate = dayjs().startOf('D');
  const matchDate = dayjs(matchTime);
  const days = matchDate.diff(todaysDate, 'day');

  let dayString = '';
  if (matchDate.isToday()) {
    dayString = i18next.t('HOME.TODAY');
  } else if (matchDate.isTomorrow()) {
    dayString = i18next.t('HOME.TOMMOROW');
  } else if (days < 3) {
    dayString = `In ${days} days`;
  } else {
    dayString = matchDate.format('MMM	D');
  }
  return {
    matchDate: matchDate.format('HH:mm'),
    dayString,
  };
};

export const checkIs2Column = (marketSpecifier = '', outcomeLength = 0) => {
  if (!marketSpecifier) return { is2Column: false, parsedMarketSpecifier: '' };
  let is2Column = false;
  const parsedMarketSpecifier = getParsedJson(marketSpecifier) || null;
  for (let specifierCount = 0; specifierCount < parsedMarketSpecifier?.length; specifierCount += 1) {
    const specifier = parsedMarketSpecifier[specifierCount];
    if (specifier) {
      const specifierName = specifier?.name;
      const specifierType = specifier?.type;
      if (specifierName === 'hcp' && specifierType === 'decimal') {
        is2Column = true;
      }
      if (specifierName === 'hcp' && specifierType === 'decimal' && outcomeLength === 3) {
        is2Column = false;
      }
      if (specifierName === 'total') {
        is2Column = true;
      }
      if (specifierName === 'total' && specifierType === 'decimal' && outcomeLength === 3) {
        is2Column = false;
      }
    }
  }
  if (outcomeLength === 2) {
    is2Column = true;
  }
  return { is2Column, specifier: parsedMarketSpecifier };
};

export const getHomeMarket = (markets = []) => {
  if (!markets.length) return null;
  let market = null;
  const homeMarkets = ['1'];
  for (let count = 0; count < markets.length; count += 1) {
    const mrkt = markets[count];
    if (homeMarkets.includes(`${mrkt?.matchMarket?.providerMarketId}`)) {
      market = mrkt;
      break;
    }
  }

  return market;
};

export const isOddActive = (bets = [], odd = null, isLive = false) => {
  if (!bets.length || !odd) return false;
  let isActive = false;
  for (let count = 0; count < bets.length; count += 1) {
    const bet = bets[count];
    if (
      // Number(bet.matchMarketId) === Number(odd.matchMarketId) &&
      bet.providerOutcomeId === odd.providerOutcomeId &&
      bet.specialBetValue === odd.specialBetValue &&
      bet.outcomeId === odd.outcomeId &&
      bet.isLive === isLive
    ) {
      isActive = true;
    }
  }
  return isActive;
};

export const oddConvertor = (format, odd) => {
  const ERROR_SIGN = '-';
  const oddVal = Number(odd);
  try {
    if (!Number.isFinite(oddVal) || oddVal < 1) return ERROR_SIGN;
    if (!oddVal) return oddVal;
    if (format === ODDS_FORMAT.EU) {
      return odd;
    }
    if (format === ODDS_FORMAT.UK) {
      let nu;
      let de;
      if (oddVal < 2) {
        const ukDiv = safeDivide(new Decimal(1), oddVal);
        if (ukDiv === '-') return '-';
        nu = 100;
        de = Math.round(new Decimal(100).times(new Decimal(1).minus(ukDiv)));
      } else {
        nu = Math.round(new Decimal(100).times(new Decimal(oddVal).minus(1)));
        de = 100;
      }
      const gcd = (d1, d2) => {
        if (d2 === 0) return d1;
        return gcd(d2, d1 % d2);
      };
      const div = gcd(nu, de);
      nu /= div;
      de /= div;
      return `${nu}/${de}`;
    }
    if (format === ODDS_FORMAT.US) {
      let val;
      if (oddVal < 2) {
        const usDenom = safeDenom(new Decimal(oddVal), 1);
        if (usDenom === '-') return '-';
        val = Math.floor(
          new Decimal(Math.round(new Decimal(new Decimal(-100).dividedBy(usDenom)).times(100))).dividedBy(100)
        );
      } else {
        val = Math.round(new Decimal(new Decimal(oddVal).minus(1)).times(100));
      }
      if (val >= 0) {
        return `+${val}`;
      }
      return `-${Math.abs(val)}`;
    }
  } catch {
    return ERROR_SIGN;
  }
  return ERROR_SIGN;
};

export const getEventTeams = (teams = null) => {
  let homeTeam = null;
  let awayTeam = null;
  let homeTeamName = '';
  let awayTeamName = '';

  if (!teams) return { awayTeam, homeTeam, homeTeamName, awayTeamName };
  for (let count = 0; teams.length > count; count += 1) {
    if (teams[count]?.type === 'away') {
      awayTeam = teams[count];
    }
    if (teams[count]?.type === 'home') {
      homeTeam = teams[count];
    }
  }

  awayTeamName = awayTeam?.team?.teamName?.[i18next.language] || awayTeam?.team?.teamName?.en || '';
  homeTeamName = homeTeam?.team?.teamName?.[i18next.language] || homeTeam?.team?.teamName?.en || '';
  return { awayTeam, homeTeam, homeTeamName, awayTeamName };
};

export const getFinalScore = (scores = []) => {
  let tempFinalScore = ['-', '-'];

  if (!scores.length || !scores) return tempFinalScore;

  const finalScore = scores.find((score) => score.type === 'FT');
  if (finalScore) {
    tempFinalScore = finalScore.score.split(':');
  }
  return tempFinalScore;
};

const groupMarketOutcomes = (market, groupByKeys = null) => {
  let outcomes;

  if (groupByKeys && groupByKeys.length) {
    // Group by only the split-triggering key(s) from specialBetValue,
    // e.g. for "setnr=1|total=9.5" with groupByKeys=["setnr"], key becomes "setnr=1"
    outcomes = {};
    market.outcome.forEach((outcome) => {
      const parts = (outcome.specialBetValue || '').split('|');
      const relevantParts = parts.filter((p) => {
        const name = p.split('=')[0];
        return groupByKeys.includes(name);
      });
      const key = relevantParts.length ? relevantParts.join('|') : outcome.specialBetValue || '';
      if (!outcomes[key]) outcomes[key] = [];
      outcomes[key].push(outcome);
      outcomes[key].sort((a, b) => +a.providerOutcomeId - +b.providerOutcomeId);
    });
  } else {
    outcomes = groupOddsData(market.outcome);
  }

  let tempMarkets = [];

  Object.values(outcomes || []).forEach((odds) => {
    const obj = { ...market, outcome: odds };
    tempMarkets.push(obj);
  });
  tempMarkets = tempMarkets.sort((ele1, ele2) => {
    const getSpecifierValue = (ele) => {
      const val = ele?.outcome?.[0]?.specialBetValue || '';
      const spec = val.includes('|') ? val.split('|')?.[1]?.split('=')?.[1] : val.split('=')?.[1];
      return spec || '0';
    };

    const outcome1Specifier = getSpecifierValue(ele1);
    const outcome2Specifier = getSpecifierValue(ele2);

    // If both specifiers are in "a:b" format
    if (outcome1Specifier.includes(':') && outcome2Specifier?.includes(':')) {
      const [aFirst, aSecond] = outcome1Specifier.split(':').map(Number);
      const [bFirst, bSecond] = outcome2Specifier.split(':').map(Number);
      return aFirst - bFirst || aSecond - bSecond;
    }

    // Otherwise, compare as numbers
    return Number(outcome1Specifier) - Number(outcome2Specifier);
  });

  return tempMarkets;
};

export const formatMarkets = (markets) => {
  let tempMarkets = [...markets];
  markets.forEach((market, index) => {
    const specifier = market?.matchMarket?.specifier;
    const isStringHcp =
      market?.matchMarket?.specifier && specifier?.[0]?.name === 'hcp' && specifier?.[0]?.type === 'string';
    if (isStringHcp) {
      tempMarkets.splice(index, 1);
      const groupedMarkets = groupMarketOutcomes(market);
      tempMarkets = groupedMarkets;
    }
  });
  return tempMarkets;
};

export const formatMarket = (market) => {
  let tempMarket = [market];
  let splitMarket = false;
  const splitKeys = [];
  const specifier = market.matchMarket.specifier;
  if (specifier?.[0]?.name === 'hcp' && specifier?.[0]?.type === 'string') {
    splitMarket = true;
  }
  let parsedSpecifier = specifier;

  try {
    if (typeof specifier === 'string') {
      parsedSpecifier = JSON.parse(specifier);
    }
  } catch (e) {
    console.warn('Invalid JSON string for specifier:', e);
  }

  if (parsedSpecifier) {
    parsedSpecifier?.forEach((speci) => {
      if (
        (speci?.name === 'quarternr' && speci?.type === 'integer') ||
        (speci?.name === 'score' && speci?.type === 'string') ||
        (speci?.name === 'setnr' && speci?.type === 'integer') ||
        (speci?.name === 'periodnr' && speci?.type === 'integer')
      ) {
        splitMarket = true;
        splitKeys.push(speci.name);
      }
    });
  }
  if (splitMarket) {
    const groupedMarkets = groupMarketOutcomes(market, splitKeys.length ? splitKeys : null);
    tempMarket = groupedMarkets;
  }
  return tempMarket;
};

const updateBetstopOutcomes = (outcomes = [], messageNumber = '') => {
  const currentOutcomes = [...outcomes];
  for (let oddCount = 0; oddCount < currentOutcomes.length; oddCount += 1) {
    currentOutcomes[oddCount] = { ...currentOutcomes[oddCount], messageNumber, active: false };
  }
  return currentOutcomes;
};

export const updateMatchMarket = (
  currentMarkets = null,
  newMarket = null,
  type = null,
  group = '',
  messageNumber = ''
) => {
  let isMarketUpdated = false;
  if (!newMarket && !type) {
    return { markets: currentMarkets, isMarketUpdated };
  }
  let currentMarket = { ...(currentMarkets || {}) };

  if (type === 'betstop') {
    if (group === 'all') {
      if (currentMarkets) {
        currentMarket.status = 'inactive';
        currentMarket.isMarketActive = 0;
        const outcomes = updateBetstopOutcomes(currentMarket.outcome, messageNumber);
        return { markets: currentMarket, isMarketUpdated: true, outcome: outcomes };
      }
    }
    if (newMarket) {
      for (let marketCount = 0; marketCount < newMarket.length; marketCount += 1) {
        const nMarket = newMarket[marketCount];
        if (currentMarket?.matchMarketId === nMarket?.match_market_id) {
          currentMarket.status = nMarket.status;
          currentMarket.isMarketActive = nMarket.is_market_active;
          const outcomes = updateBetstopOutcomes(currentMarket.outcome, messageNumber);
          return { markets: currentMarket, isMarketUpdated: true, outcome: outcomes };
        }
      }
    }
  }

  // if (!currentMarkets) {
  //   currentMarket = {
  //     matchMarketId: newMarket?.matchMarketId,
  //     status: newMarket?.status,
  //     isSettled: newMarket?.isSettled,
  //     isMarketActive: newMarket?.isMarketActive,
  //     outcome: newMarket?.outcomes || [],
  //     matchMarket: {
  //       marketId: newMarket?.marketId,
  //       providerMarketId: newMarket?.market?.providerMarketId,
  //       marketName: newMarket?.market?.marketName,
  //       specifier: newMarket?.market?.specifier,
  //       isLive: newMarket?.isLive,
  //     },
  //   };
  //   return { markets: currentMarket, isMarketUpdated: true };
  // }
  if (`${currentMarket?.matchMarket?.marketId}` === `${newMarket?.marketId}`) {
    isMarketUpdated = true;
    const currentOutcomes = [...currentMarket.outcome];
    const newOutcomes = newMarket?.outcomes || [];

    for (let newOddCount = 0; newOddCount < newOutcomes.length; newOddCount += 1) {
      const newOutcome = newOutcomes[newOddCount];
      for (let oddCount = 0; oddCount < currentMarket?.outcome.length; oddCount += 1) {
        const outcome = currentMarket?.outcome[oddCount];
        if (
          // `${outcome?.providerOutcomeId}` === `${newOutcome?.providerOutcomeId}` &&
          `${outcome?.outcomeId}` === `${newOutcome?.outcomeId}`
          //  && `${outcome?.specialBetValue}`) ===
          // `${newOutcome?.specialBetValue}`
        ) {
          if (Number(currentOutcomes?.[oddCount]?.messageNumber || 0) <= Number(newOutcome?.messageNumber || 0)) {
            currentOutcomes[oddCount] = {
              ...currentOutcomes[oddCount],
              active: newOutcome?.active,
              odd: newOutcome?.odd,
              isSettled: newOutcome?.isSettled,
              isLive: newOutcome?.isLive,
              messageNumber: Number(newOutcome?.messageNumber || 0),
              // ...(newOutcome?.marketOutcome?.outcomeName?.[i18n?.language] ? { marketOutcome: newOutcome.marketOutcome } : {}),
            };
          }
          break;
        }
      }
    }

    currentMarket = {
      ...currentMarket,
      status: newMarket?.status || 'active',
      isMarketActive: newMarket?.active || true,
      outcome: currentOutcomes,
    };
  }
  return { markets: currentMarket, isMarketUpdated };
};

export const updateDashboardMatches = (match, socketData) => {
  const tempMatch = { ...match };
  try {
    const {
      betStatus,
      currentState,
      isLive,
      matchTime,
      score,
      matchScoreResult,
      totalMarket,
      market = null,
      matchId = 0,
      type = null,
      group = '',
      messageNumber,
    } = socketData;

    if (`${tempMatch.matchId}` === `${matchId}`) {
      if (market) {
        // eslint-disable-next-line no-debugger
        let targetMarket = null;
        let marketIndex = -1;
        // find correct index in matchMarkets
        if (tempMatch?.matchMarkets?.length > 0) {
          marketIndex = tempMatch?.matchMarkets?.findIndex((m) => `${m.marketId}` === `${market.marketId}`);

          targetMarket = marketIndex !== -1 ? tempMatch.matchMarkets[marketIndex] : tempMatch.matchMarkets[0]; // fallback to first if not found
        } else {
          targetMarket = tempMatch.matchMarkets;
        }
        const { markets, isMarketUpdated } = updateMatchMarket(targetMarket, market, type, group, messageNumber);
        if (isMarketUpdated) {
          const updatedMarkets = tempMatch.matchMarkets.map((markt) =>
            markt.marketId === markets.marketId ? { ...markt, ...markets } : markt
          );
          const marketExists = tempMatch.matchMarkets.some((mrkt) => mrkt.marketId === markets.marketId);
          if (marketExists) tempMatch.matchMarkets = updatedMarkets;

          if (type) {
            return tempMatch;
          }
        }
      }

      if (betStatus || betStatus === 0) {
        tempMatch.betStatus = betStatus;
      }
      if (currentState) {
        tempMatch.currentState = currentState;
      }
      if (isLive || typeof isLive === 'boolean') {
        tempMatch.isLive = isLive;
      }
      if (matchTime) {
        tempMatch.matchTime = matchTime;
      }
      if (score) {
        tempMatch.score = score;
      }
      if (totalMarket) {
        tempMatch.totalMarket = totalMarket;
      }
      if (matchScoreResult) {
        tempMatch.matchScoreResult = matchScoreResult;
      }
    }

    return tempMatch;
  } catch (error) {
    return match;
  }
};
const findMarketByMatchMarketId = (currentMarkets, matchMarketId) => {
  if (!currentMarkets || typeof currentMarkets !== 'object') return null;

  const targetId = String(matchMarketId);

  // eslint-disable-next-line no-restricted-syntax
  for (const key of Object.keys(currentMarkets)) {
    const market = currentMarkets[key];
    if (Array.isArray(market?.matchMarketIds) && market.matchMarketIds.includes(targetId)) {
      return market;
    }
  }

  return null;
};
const findMarketKeyId = (currentMarkets, matchMarketId) => {
  if (!currentMarkets || typeof currentMarkets !== 'object') return null;

  const targetId = String(matchMarketId);

  // eslint-disable-next-line no-restricted-syntax
  for (const key of Object.keys(currentMarkets)) {
    const market = currentMarkets[key];
    if (Array.isArray(market?.matchMarketIds) && market.matchMarketIds.includes(targetId)) {
      return key;
    }
  }

  return null;
};
export const updateSingleMatchMarket = (
  currentMarkets = {},
  newMarket = null,
  marketIds = [],
  type = null,
  group = null,
  messageNumber = 0
) => {
  let isMarketUpdated = false;
  if (!newMarket && !type) {
    return { tempMarkets: currentMarkets, isMarketUpdated: false, marketIds };
  }
  const tempMarketIds = [...marketIds];
  const tempMarkets = { ...currentMarkets };

  if (type === 'odd-change') {
    const marketKey = Number(newMarket?.matchMarketId);
    const market = findMarketByMatchMarketId(currentMarkets, marketKey);
    if (market) {
      isMarketUpdated = true;
      let currentMarket = market;
      const currentOutcomes = [...currentMarket.outcome];
      const newOutcomes = newMarket?.outcomes || [];
      // console.log(newMarket, newOutcomes?.[ 0 ]?.specialBetValue, 'specialBetValue');
      for (let newOutCount = 0; newOutCount < newOutcomes.length; newOutCount += 1) {
        const newOutcome = newOutcomes[newOutCount];
        let currentOutcomeIndex = -1;
        // const currentOutcomeIndex = currentMarket?.outcome?.findIndex(
        //   (outcome) =>
        //     compareInString(outcome?.providerOutcomeId, newOutcome?.providerOutcomeId) &&
        //     compareInString(outcome?.outcomeId, newOutcome?.outcomeId) &&
        //     compareInString(outcome?.specialBetValue, newOutcome?.specialBetValue)
        // );
        for (let oddCount = 0; oddCount < currentMarket?.outcome.length; oddCount += 1) {
          const outcome = currentMarket?.outcome[oddCount];
          if (
            // `${outcome?.providerOutcomeId}` === `${newOutcome?.providerOutcomeId}` &&
            `${outcome?.outcomeId}` === `${newOutcome?.outcomeId}`
            // `${outcome?.specialBetValue}` === `${newOutcome?.specialBetValue}`
          ) {
            currentOutcomeIndex = oddCount;
            break;
          }
        }
        if (currentOutcomeIndex !== -1) {
          // eslint-disable-next-line no-debugger
          // console.log(
          //   Number(currentOutcomes?.[ currentOutcomeIndex ]?.messageNumber),
          //   currentOutcomes?.[ currentOutcomeIndex ],
          //   newOutcome,
          //   'currentOutcomes'
          // );

          if (
            Number(currentOutcomes?.[currentOutcomeIndex]?.messageNumber || 0) <= Number(newOutcome?.messageNumber || 0)
          ) {
            currentOutcomes[currentOutcomeIndex] = {
              ...currentOutcomes[currentOutcomeIndex],
              active: newOutcome.active,
              odd: newOutcome.odd,
              isSettled: newOutcome.isSettled,
              isLive: newOutcome.isLive,
              messageNumber: Number(newOutcome?.messageNumber || 0),
              ...(newOutcome?.marketOutcome?.outcomeName?.[i18n?.language] || newOutcome?.marketOutcome?.outcomeName?.en
                ? { marketOutcome: newOutcome.marketOutcome }
                : {}),
            };
          } else if (logging.sportsbookLog) {
            // eslint-disable-next-line no-console
            console.log('Outcome skipped', newOutcome);
          }
        } else {
          currentOutcomes.push(newOutcome);
        }
      }
      currentMarket = {
        ...currentMarket,
        status: newMarket?.status || 'active',
        isMarketActive: newMarket?.isMarketActive || true,
        outcome: currentOutcomes,
      };
      const existedMarketKey = findMarketKeyId(tempMarkets, marketKey);
      tempMarkets[existedMarketKey] = currentMarket;
    }
    //  else {
    //   isMarketUpdated = true;
    //   tempMarketIds.push(marketKey);
    //   tempMarkets[marketKey] = {
    //     matchMarketId: newMarket?.matchMarketId,
    //     status: newMarket?.status,
    //     isSettled: newMarket?.isSettled,
    //     isMarketActive: newMarket?.isMarketActive,
    //     outcome: newMarket?.outcomes || [],
    //     matchMarket: {
    //       marketId: newMarket?.marketId,
    //       providerMarketId: newMarket?.market?.providerMarketId,
    //       marketName: newMarket?.market?.marketName,
    //       specifier: newMarket?.market?.specifier,
    //       isLive: newMarket?.isLive,
    //     },
    //   };
    // }
    return { tempMarkets, isMarketUpdated, marketIds: tempMarketIds };
  }
  if (type === 'betstop') {
    if (group === 'all') {
      for (let idCount = 0; idCount < marketIds.length; idCount += 1) {
        const currentMarket = currentMarkets?.[marketIds?.[idCount]] || null;
        if (currentMarket) {
          const currentOutcomes = updateBetstopOutcomes(currentMarket.outcome, messageNumber);
          // console.log(currentOutcomes, messageNumber, 'updateBetstopOutcomes')
          isMarketUpdated = true;
          tempMarkets[marketIds?.[idCount]] = {
            ...currentMarket,
            status: 'inactive',
            isMarketActive: 0,
            outcome: currentOutcomes,
          };
        }
      }
    } else {
      for (let marketCount = 0; marketCount < newMarket.length; marketCount += 1) {
        const nMarket = newMarket?.[marketCount];
        const currentMarket = currentMarkets?.[nMarket?.match_market_id] || null;
        if (currentMarket) {
          const currentOutcomes = updateBetstopOutcomes(currentMarket.outcome, messageNumber);
          isMarketUpdated = true;
          tempMarkets[nMarket?.match_market_id] = {
            ...currentMarket,
            status: nMarket?.status,
            isMarketActive: nMarket?.is_market_active,
            outcome: currentOutcomes,
          };
        }
      }
    }
  }
  return { tempMarkets, isMarketUpdated, marketIds: tempMarketIds };
};
// sportsbook for specific user in production

export const isSportsbookEnabledForUser = () => true;
// environment, userData, allowedUsername
// const env = (environment || '').toLowerCase();
// const username = (userData?.username || userData?.userName || '').trim().toLowerCase();
// const allow = (allowedUsername || '').trim().toLowerCase();

// if (!env || env !== 'production') return true;
// if (!allow || !username) return false;

// return username === allow;

export const isAllOutcomesLocked = (outcomes) => {
  let active = false;
  for (let count = 0; count < outcomes?.length; count += 1) {
    if (outcomes[count]?.active) {
      active = true;
      break;
    }
  }
  return !active;
};

export const buildOutcomeName = (outcome, outcomeName) => {
  const existing = outcome?.marketOutcome?.outcomeName;
  const providerId = outcome?.providerOutcomeId || '';

  if (
    existing &&
    typeof existing === 'object' &&
    !providerId.includes('sr:winning_margin') &&
    !providerId.includes('sr:winning_method')
  ) {
    return { ...existing, en: outcomeName };
  }

  const isPlayerOdd =
    providerId.includes('sr:player') ||
    providerId.includes('pre:playerprops') ||
    providerId.includes('sr:winning_margin') ||
    providerId.includes('sr:winning_method');

  return {
    en: isPlayerOdd ? getTypeEn(outcome?.type) || providerId : getTypeEn(outcome?.type) || providerId,
  };
};

export const groupAndSortMatches = (searchedMatches = []) => {
  if (!searchedMatches.length) return [];

  // const sportsMap = {};
  const sportsMap = new Map();

  searchedMatches.forEach((item) => {
    const sportId = item.sportId;

    // if (!sportsMap[sportId]) {
    //   sportsMap[sportId] = {
    //     sportId: item.sportId,
    //     Sport: item.Sport,
    //     matches: [],
    //   };
    // }
    if (!sportsMap.has(sportId)) {
      sportsMap.set(sportId, {
        sportId: item.sportId,
        Sport: item.Sport,
        matches: [],
      });
    }

    const enrichedMatches = (item.matches || []).map((match) => ({
      ...match,
      tournamentName: item.tournamentName,
      tournamentId: item.tournamentId,
      country: item.Country,
    }));

    // sportsMap[sportId].matches.push(...enrichedMatches);
    sportsMap.get(sportId).matches.push(...enrichedMatches);
  });

  // Sorting (Live → Upcoming → Later)
  // Object.values(sportsMap).forEach((sport) => {
  Array.from(sportsMap.values()).forEach((sport) => {
    sport.matches.sort((a, b) => {
      const now = new Date();

      const aDate = new Date(a.matchDate);
      const bDate = new Date(b.matchDate);

      // Live first
      if (a.isLive && !b.isLive) return -1;
      if (!a.isLive && b.isLive) return 1;

      // Both live → latest first
      if (a.isLive && b.isLive) {
        return bDate - aDate;
      }

      // Future matches
      const aIsFuture = aDate >= now;
      const bIsFuture = bDate >= now;

      if (aIsFuture && !bIsFuture) return -1;
      if (!aIsFuture && bIsFuture) return 1;

      // Both future → nearest first
      if (aIsFuture && bIsFuture) {
        return aDate - bDate;
      }

      // Past matches → latest first
      return bDate - aDate;
    });
  });
  // return Object.values(sportsMap);
  return Array.from(sportsMap.values());
};
