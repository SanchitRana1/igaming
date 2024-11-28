/* eslint-disable no-use-before-define */
import React from "react";

import dayjs from "dayjs";
import isTommorow from "dayjs/plugin/isTomorrow";
import isToday from "dayjs/plugin/isToday";
import i18next from "i18next";

// import translationsEN from "i18n/locales/en/index";
// import translationsES from "i18n/locales/es/index";
// import translationsPT from "i18n/locales/pt/index";
import {
  COMPETITOR1,
  COMPETITOR2,
  Disable12Translation,
  FEEDPROVIDER,
  ODD_TO_TEAMNAME_MARKETID,
  oddsFormats
} from "./constants";
import { SPORTBOOK_ROUTES } from "./routes";
import { ODDS_DATA } from "./odds.translation";

export const getBetData = ({
  providerOutcomeId,
  specialBetValue,
  variant,
  market,
  match,
  selectedSportId,
  homeTeamId,
  awayTeamId,
  feedProvider
}) => {
  if (!market || !market?.outcomes || !market?.outcomes?.length) return;

  const odd = market?.outcomes.filter((outcome) =>
    isBetEqualToOutcome(
      { providerOutcomeId, specialBetValue, variant, feedProvider },
      outcome
    )
  );

  const marketData = { ...market, outcomes: null };
  if (marketData && Object.keys(marketData)?.length) {
    delete marketData?.outcomes;
  }
  const betData = {
    countryId: match?.countryId,
    sportId: match?.sportId,
    selectedSportId,
    providerMatchId: match?.providerMatchId,
    outcomeType: odd[0],
    tournament: match?.tournament?.tournamentName,
    tournamentId: match?.tournamentId,
    odds: odd[0]?.odd,
    outcomeId: odd[0]?.outcomeId,
    providerOutcomeId: odd[0]?.providerOutcomeId,
    betStatus: match?.betStatus,
    marketId: market?.marketId,
    market: marketData,
    matchId: match?.matchId,
    matchMarketId: market?.matchMarketId,
    teams: match?.teams,
    homeTeamId,
    awayTeamId,
    isLive: match?.isLive,
    countryName: match?.country?.countryName,
    specialBetValue: odd[0]?.specialBetValue,
    variant: odd[0]?.variant,
    matchDate: match?.matchDate,
    stake: 0,
    providerMarketId: market?.market?.[0]?.providerMarketId,
    feedProvider,
    subTypeId: market?.market?.[0]?.subTypeId,
    matchTime: match?.matchTime,
    status: match?.status,
    matchScoreResult: match?.matchScoreResult.map((score) => ({
      type: score?.type,
      score: score?.score
    }))
  };

  return betData;
};

export function getName (obj, language) {
  if (!obj) return "";
  const extractName = obj?.[language]
    ? obj?.[language]
    : obj?.en || obj?.BET;

  if (extractName && extractName?.includes("&amp;")) {
    return extractName?.replace("&amp;", "&");
  }
  return extractName || "";
}

export function oddsConverter (value, oddType) {
  if (!value || value === "-") return "-";
  if (oddType === oddsFormats[0]) return parseFloat(value).toFixed(2);
  if (oddType === oddsFormats[2])
    return `${parseFloat(value - 1).toFixed(2)}/1`;

  const val = value.toString();
  const dotIndex = val.indexOf(".");
  let roundedValue;
  if (dotIndex >= 0) {
    if (dotIndex === val.length - 2) {
      roundedValue = `${val}0`;
    } else {
      roundedValue = val.slice(0, dotIndex + 3);
    }
  } else {
    roundedValue = `${val}.00`;
  }

  if (oddType === oddsFormats[1]) {
    roundedValue = parseFloat(roundedValue);
    if (roundedValue >= 2) {
      roundedValue = (roundedValue - 1) * 100;
    }
    if (value < 2) {
      roundedValue = -100 / (roundedValue - 1);
    }
    roundedValue = roundedValue.toFixed(0);
  }
  return roundedValue;
}

export function getTeamId (teams, extarctTeamType) {
  return teams?.filter((team) => team.type === extarctTeamType)[0]?.teamId;
}

export function getProviderTeamId (teams, extarctTeamType) {
  if (!teams || !teams?.length) {
    return "";
  }
  if (teams?.length) {
    const providerTeamData = teams?.filter(
      (team) => team?.type === extarctTeamType
    );

    if (providerTeamData?.length) {
      return providerTeamData?.[0].team?.providerTeamId;
    }
  }
  return "";
}

export function getTeamName (teams, extarctTeamType, language) {
  if (!teams || !teams?.length) {
    return "";
  }
  if (teams?.length) {
    const teamNameData = teams?.filter((team) => team.type === extarctTeamType);

    if (teamNameData?.length) {
      return (
        getName(teamNameData?.[0]?.team?.teamName, language) ||
        getName(teamNameData?.[0]?.team?.teamName, "BET") ||
        getName(teamNameData?.[0]?.team?.teamName, "en")
      );
    }
  }
  return "";
}

const customOddsOrder = [
  "{$competitor1} ({-hcp})",
  "{$competitor1} ({+hcp})",
  COMPETITOR1,
  "{$competitor1} ({hcp})",
  "1",
  "draw",
  "x",
  "draw ({hcp})",
  COMPETITOR2,
  "{$competitor2} ({hcp})",
  "{$competitor2} ({+hcp})",
  "{$competitor2} ({-hcp})",
  "2",
  "over {total}",
  "o",
  "over",
  "under {total}",
  "u",
  "under"
];
const covertOutcome = ({
  copyMarket,
  isThreeOutcomeEqual,
  isTwoOutcomeEqual
}) => {
  if (isThreeOutcomeEqual) {
    const combineSliceOutcomes = [];
    for (let i = 0; i < copyMarket?.outcomes?.length; i += 3) {
      const slicedOutcome = copyMarket?.outcomes.slice(i, i + 3);
      slicedOutcome?.sort((a, b) => (
        customOddsOrder.indexOf(`${a.type}`) -
        customOddsOrder.indexOf(`${b.type}`)
      ));
      combineSliceOutcomes.push(...slicedOutcome);
    }
    copyMarket.outcomes = combineSliceOutcomes;
    return copyMarket;
  }
  if (isTwoOutcomeEqual) {
    const combineSliceOutcomes = [];
    for (let i = 0; i < copyMarket?.outcomes?.length; i += 2) {
      const slicedOutcome = copyMarket?.outcomes.slice(i, i + 2);
      slicedOutcome?.sort((a, b) => (
        customOddsOrder.indexOf(`${a.type}`) -
        customOddsOrder.indexOf(`${b.type}`)
      ));
      combineSliceOutcomes.push(...slicedOutcome);
    }
    copyMarket.outcomes = combineSliceOutcomes;
    return copyMarket;
  }
};
export function getMarketsByOrder (match, onlySorting = false, onlyFirst) {
  if (!match) return null;
  const markets = onlyFirst
    ? match?.matchMarkets?.slice(0, 1)
    : match?.matchMarkets?.slice(0);
  const copyMarkets = markets?.map((market) => {
    const copyMarket = {
      ...market,
      outcomes: market?.outcomes?.slice(0)
    };
    if (
      `${copyMarket?.outcomes?.[0]?.specialBetValue}` &&
      !copyMarket?.outcomes?.every(
        (outcome) =>
          outcome.specialBetValue === copyMarket?.outcomes?.[0]?.specialBetValue
      )
    ) {
      const isThreeOutcomeEqual =
        copyMarket?.outcomes?.[0]?.specialBetValue ===
        copyMarket?.outcomes?.[1]?.specialBetValue &&
        copyMarket?.outcomes?.[0]?.specialBetValue ===
        copyMarket?.outcomes?.[2]?.specialBetValue;
      const isTwoOutcomeEqual =
        copyMarket?.outcomes?.[0]?.specialBetValue ===
        copyMarket?.outcomes?.[1]?.specialBetValue;

      if (
        copyMarket?.outcomes?.length >= 3 &&
        (isThreeOutcomeEqual || isTwoOutcomeEqual)
      ) {
        return covertOutcome({
          copyMarket,
          isThreeOutcomeEqual,
          isTwoOutcomeEqual
        });
      }
      return copyMarket;
    }
    if (
      copyMarket?.outcomes.every((outcome) => customOddsOrder.includes(outcome.type))
    ) {
      copyMarket?.outcomes?.sort((a, b) => (
        customOddsOrder.indexOf(`${a.type}`) -
        customOddsOrder.indexOf(`${b.type}`)
      ));
      return copyMarket;
    }
    copyMarket?.outcomes?.sort((a, b) => {
      if (parseInt(a.providerOutcomeId) > parseInt(b.providerOutcomeId))
        return 0;
      if (
        parseInt(a.providerOutcomeId) < parseInt(b.providerOutcomeId)
      )
        return -1;
      return 1;
    });
    return copyMarket;


  });
  if (onlySorting) return copyMarkets;
  const marketList = [];
  if (!copyMarkets?.length) return [];
  const marketOutcomes = copyMarkets?.[0]?.outcomes;
  if (
    (marketOutcomes?.[0]?.specialBetValue &&
      `${marketOutcomes?.[0]?.specialBetValue}`) ||
    (marketOutcomes?.[0]?.variant && `${marketOutcomes?.[0]?.variant}`) ||
    marketOutcomes?.length > 3
  ) {
    const firstMarketOutcomes = marketOutcomes.slice(0, 2);
    const firstMarketRemainOutcomes = marketOutcomes.slice(
      2,
      marketOutcomes?.length
    );
    marketList.push({
      ...copyMarkets?.[0],
      outcomes: firstMarketOutcomes
    });
    if (marketOutcomes?.length > 2)
      marketList.push({
        ...copyMarkets?.[0],
        outcomes: firstMarketRemainOutcomes
      });
    marketList.push(...copyMarkets.slice(1));
    return marketList;
  }
  return copyMarkets;

}

export function replaceCompetitor (str) {
  if (!str) return "";
  str = `${str}`;
  return str
    ?.replaceAll(COMPETITOR1, "1")
    ?.replaceAll(COMPETITOR2, "2")
    ?.replaceAll("&amp;", "&")
    ?.replaceAll("amp;", "");
}

export function replaceOnlyCompetitorWithTeam (str, homeTeam, awayTeam) {
  if (!str) return "";
  str = `${str}`;
  return str
    ?.replaceAll(COMPETITOR1, homeTeam)
    ?.replaceAll(COMPETITOR2, awayTeam)
    ?.replaceAll("&amp;", "&")
    ?.replaceAll("amp;", "");
}

function replaceCompetitorWithTeam (
  input,
  homeTeam,
  awayTeam,
  providerMarketId,
  subTypeId,
  isLive
) {
  const isTransEnable = Disable12Translation[isLive ? "LIVE" : "PRE"]?.includes(
    providerMarketId && subTypeId
      ? `${providerMarketId}_${subTypeId}`
      : `${providerMarketId}_`
  );
  if (compareInString(input, "1") && !isTransEnable) {
    return homeTeam;
  } if (compareInString(input, "2") && !isTransEnable) {
    return awayTeam;
  }

  const replacedStr = input
    .replace(/\{\$competitor1\}/g, homeTeam)
    .replace(/\{\$competitor2\}/g, awayTeam);

  return replacedStr;
}

export const outcomeTypeFormatter = ({
  outcome,
  homeTeamName,
  awayTeamName,
  providerMarketId,
  feedProvider,
  language,
  subTypeId
}) => {
  const outcomeData = ODDS_DATA[outcome?.type?.toLowerCase()];
  const oddType = outcomeData
    ? `${outcomeData?.[language] ? outcomeData?.[language] : outcome?.type}`
    : outcome?.type;
  if (!outcome || !oddType) return "";
  if (
    // compareInString(FEEDPROVIDER.ESPORT, feedProvider) &&
    homeTeamName &&
    (compareInString(oddType, "1") || compareInString(oddType, COMPETITOR1))
  ) {
    const specialBetValue = outcome?.specialBetValue
      ? outcome?.specialBetValue
      : "";

    return specialBetValue
      ? `${homeTeamName} (${specialBetValue})`
      : `${homeTeamName}`;
  }

  if (
    // compareInString(FEEDPROVIDER.ESPORT, feedProvider) &&
    awayTeamName &&
    (compareInString(oddType, "2") || compareInString(oddType, COMPETITOR2))
  ) {
    const specialBetValue = outcome?.specialBetValue
      ? outcome?.specialBetValue
      : "";

    return specialBetValue
      ? `${awayTeamName} (${specialBetValue})`
      : `${awayTeamName}`;
  }

  let outcomeType = "";
  let formattedOutComeType = outcome && replaceCompetitor(oddType);
  const marketAndSubTypeId = outcome?.isLive
    ? `${providerMarketId}_${subTypeId || ""}`
    : providerMarketId;
  if (
    ODD_TO_TEAMNAME_MARKETID[outcome?.isLive ? "live" : "preLive"]?.filter(
      (id) => compareInString(marketAndSubTypeId, id)
    )?.length
  ) {
    if (homeTeamName && awayTeamName) {
      formattedOutComeType = replaceCompetitorWithTeam(
        oddType,
        homeTeamName,
        awayTeamName,
        providerMarketId,
        subTypeId,
        outcome?.isLive
      );
    }
  }

  const matchFromOutcomeType =
    outcome && formattedOutComeType?.match(/\{([^}]+)\}/);
  if (
    outcome &&
    outcome?.specialBetValue &&
    matchFromOutcomeType &&
    matchFromOutcomeType?.length > 1
  ) {
    // for ex : "over {total}"
    outcomeType = formattedOutComeType?.replace(
      `${matchFromOutcomeType[0]}`,
      `(${outcome?.specialBetValue})`
    );
  } else if (outcome?.specialBetValue && formattedOutComeType) {
    outcomeType = `${formattedOutComeType} (${outcome?.specialBetValue})`;
  } else outcomeType = formattedOutComeType;

  return outcomeType.replace("((", "(").replace("))", ")");
};

export function getMarketColumn (market) {
  const pattern = /\b(?:[ou]|over|under|Over|Under)\b/;
  if (market?.outcomes?.length && pattern.test(market?.outcomes?.[0]?.type)) {
    return 6;
  }
  if (
    market?.outcomes?.length === 2 ||
    market?.outcomes?.[0]?.specialBetValue ||
    `${market?.outcomes?.[0]?.specialBetValue}` ||
    market?.outcomes?.[0]?.variant ||
    `${market?.outcomes?.[0]?.variant}`
  ) {
    if (market?.outcomes?.length === 3) {
      return 4;
    }
    if (
      market?.outcomes?.length >= 3 &&
      market?.outcomes?.[0]?.specialBetValue ===
      market?.outcomes?.[1]?.specialBetValue &&
      market?.outcomes?.[0]?.specialBetValue ===
      market?.outcomes?.[2]?.specialBetValue
    ) {
      return 4;
    }
    return 6;
  }
  return 4;

}
export let codec = null;
export const decodeSocketData = (value) => {
  try {
    if (!codec) codec = require("json-url")("lzma");
    return codec
      .decompress(value)
      .then((decodeVal) => new Promise((res) => {
        res(decodeVal);
      }))
      .catch((err) => console.log(err));
  } catch (err) {
    console.log(err);
    return null;
  }
};

export const getUpdatedMarketData = (
  previousMatchmarketObj,
  newMatchMarket,
  // betStatus
) => {
  const markets = previousMatchmarketObj;
  if (!newMatchMarket || !newMatchMarket?.length) return previousMatchmarketObj;
  if (previousMatchmarketObj) {
    for (let i = 0; i < newMatchMarket.length; i++) {
      const marketWithUpdatedData = newMatchMarket?.[i];
      if (
        previousMatchmarketObj?.[marketWithUpdatedData?.matchMarketId] &&
        marketWithUpdatedData?.outcomes?.length
      ) {
        const marketWithPrevDataCopy = {
          ...previousMatchmarketObj?.[marketWithUpdatedData?.matchMarketId]
        };
        const prevMarketWithPrevoutcomesCopy =
          marketWithPrevDataCopy.outcomes?.map((outcome) => ({
            ...outcome
          }));
        if (marketWithPrevDataCopy && marketWithUpdatedData?.outcomes) {
          marketWithUpdatedData?.outcomes?.forEach((outcome) => {
            const findOutcomeIndex = prevMarketWithPrevoutcomesCopy?.findIndex(
              (outcomeData) => isBetEqualToOutcome(outcomeData, outcome)
            );
            const foundOutcomeData =
              prevMarketWithPrevoutcomesCopy?.[findOutcomeIndex];
            if (findOutcomeIndex !== -1) {
              if (
                !(
                  compareInString(foundOutcomeData?.active, outcome?.active) &&
                  compareInString(foundOutcomeData?.odd, outcome?.odd) &&
                  compareInString(foundOutcomeData?.type, outcome?.type)
                )
              ) {
                prevMarketWithPrevoutcomesCopy[findOutcomeIndex] = {
                  ...outcome,
                  isSocketUpdated: true
                };
              }
            } else {
              prevMarketWithPrevoutcomesCopy.push(outcome);
            }
          });
          marketWithPrevDataCopy.outcomes = prevMarketWithPrevoutcomesCopy;

          markets[marketWithUpdatedData?.matchMarketId] =
            marketWithPrevDataCopy;
        }
      }
    }
    return markets;
  }
};
export const getUpdatedData = (previousMatchmarket, newMatchMarket) => {
  if (!newMatchMarket || !newMatchMarket?.length) return previousMatchmarket;

  if (!previousMatchmarket || !previousMatchmarket?.length)
    return newMatchMarket;
  let tempPreviousMatchmarket = [];
  if (previousMatchmarket && previousMatchmarket.length) {
    tempPreviousMatchmarket = previousMatchmarket.map((obj) => obj);

    for (let i = 0; i < newMatchMarket.length; i++) {
      const findMarketIndex = previousMatchmarket.findIndex(({ matchMarketId }) =>
        compareInString(newMatchMarket[i]?.matchMarketId, matchMarketId)
      );

      if (findMarketIndex !== -1) {
        newMatchMarket[i].outcomes.forEach((outcome) => {
          const tempPrevMarketOutcome =
            tempPreviousMatchmarket[findMarketIndex]?.outcomes;
          const findOutcomeIndex = tempPrevMarketOutcome?.findIndex(
            (outcomePrev) => isBetEqualToOutcome(outcomePrev, outcome)
          );

          if (findOutcomeIndex !== -1) {
            if (
              !(
                tempPrevMarketOutcome[findOutcomeIndex]?.active ===
                outcome?.active &&
                compareInString(
                  tempPrevMarketOutcome[findOutcomeIndex]?.odd,
                  outcome?.odd
                ) &&
                compareInString(
                  tempPrevMarketOutcome[findOutcomeIndex]?.type,
                  outcome?.type
                )
              )
            ) {
              tempPrevMarketOutcome[findOutcomeIndex] = {
                ...tempPrevMarketOutcome[findOutcomeIndex],
                ...outcome,
                isSocketUpdated: true
              };
            }
          } else {
            tempPrevMarketOutcome.push({
              ...outcome,
              isSocketUpdated: false
            });
          }
        });
      }
    }
    return tempPreviousMatchmarket;
  }
};

export function compareInString (args1, args2) {
  return `${args1}` === `${args2}`;
}

export const getMatchTime = (matchTime = "") => {
  if (!matchTime) {
    return {
      matchDate: "",
      dayString: ""
    };
  }
  dayjs.extend(isTommorow);
  dayjs.extend(isToday);
  const todaysDate = dayjs().startOf("D");
  const matchDate = dayjs(matchTime);
  const days = matchDate.diff(todaysDate, "day");

  let dayString = "";
  if (matchDate.isToday()) {
    dayString = i18next.t("SCHEDULE.TODAY");
  } else if (matchDate.isTomorrow()) {
    dayString = i18next.t("SCHEDULE.TOMMOROW");
  } else if (days < 3) {
    dayString = `In ${days} days`;
  } else {
    dayString = matchDate.format("MMM	D");
  }
  return {
    matchDate: matchDate.format("HH:mm"),
    dayString
  };
};

export function getMarketName (
  homeTeamName,
  awayTeamName,
  marketData,
  language,
  // feedProvider
) {
  const market = {
    ...marketData?.market?.[0],
    outcomes: marketData?.outcomes
  };

  if (!market?.marketName) return "";
  //   const regex12 = /\b1\b|\b2\b/g;

  let marketName = replaceOnlyCompetitorWithTeam(
    getName(market?.marketName, language),
    homeTeamName,
    awayTeamName
  );

  //   if (homeTeamName && awayTeamName)
  //     marketName = marketName.replace(regex12, (match) =>
  //       compareInString(match, "1") ? homeTeamName : awayTeamName
  //     );

  const regex = /\{([^}]+)\}/;
  const match = marketName?.match(regex);
  const matchedContent = match?.length > 1 && match?.[1];

  if (
    matchedContent &&
    market?.outcomes?.every(
      ({ variant }) => variant && market?.outcomes[0]?.variant === variant
    )
  ) {
    const matchedTexts = [...marketName.matchAll(/\{([^}]+)\}/g)];

    const variant = market?.outcomes[0]?.variant;
    matchedTexts.forEach((matchedText) => {
      const matchStr = matchedText?.length > 1 && matchedText?.[1];
      if (matchStr) {
        const find = `${matchStr?.replace(/[^a-zA-Z0-9]/g, "")}=`;
        const matchedContentIndexInVariant = variant.search(find);
        if (matchedContentIndexInVariant !== -1 && find?.length) {
          const matchStrValueInVariant = variant
            ?.slice(matchedContentIndexInVariant + find?.length)
            ?.match(/^[+-]?\d+(?::\d+)*/);

          if (matchStrValueInVariant?.length)
            marketName = marketName?.replace(
              `{${matchStr}}`,
              `${matchStrValueInVariant?.[0]}`
            );
        }
      }
    });
  } else if (
    market?.outcomes?.length &&
    market?.outcomes?.every(
      ({ variant }) => variant && market?.outcomes[0]?.variant === variant
    )
  ) {
    const variantMatch = market?.outcomes?.[0]?.variant?.match(/[+-\d]+.*/g);
    if (variantMatch) marketName = `${marketName} ${variantMatch}`;
  } else if (
    market?.outcomes?.length &&
    market?.outcomes?.every(
      (outcome) =>
        outcome?.specialBetValue &&
        market?.outcomes[0]?.specialBetValue === outcome?.specialBetValue
    ) &&
    matchedContent
  ) {
    marketName = marketName?.replace(
      `{${matchedContent}}`,
      `(${market?.outcomes[0]?.specialBetValue})`
    );
  } else if (matchedContent) {
    marketName = marketName?.replace(`{${matchedContent}}`, "");
  }

  return marketName;
}

export function getErrorMessageObj (error) {
  if (error?.message) {
    return {
      error: error?.message || ""
    };
  }
  if (error?.data?.message)
    return {
      error: error?.data?.message || ""
    };
  if (typeof error?.data?.errorMsg === "string") {
    return { error: error?.data?.errorMsg };
  }

  if (typeof error?.data?.errorMsg === "object") {
    if (Object.values(error?.data?.errorMsg)?.length) {
      return { error: Object.values(error?.data?.errorMsg)?.[0] };
    }
  }

  return { error: "" };
}

export const loadState = (key) => {
  try {
    const serializedState = localStorage.getItem(key);
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("statesportbook", serializedState);
  } catch (err) {
    console.log(err);
  }
};

export const isOutcomeValid = (outcome, betStatus) => (
  outcome?.type &&
  outcome?.odd &&
  !compareInString(outcome?.type, "-1") &&
  outcome.active &&
  compareInString(betStatus, "1")
);

export const isBetEqualToOutcome = (bet, outcome) => (
  compareInString(bet?.providerOutcomeId, outcome?.providerOutcomeId) &&
  compareInString(bet?.specialBetValue, outcome?.specialBetValue) &&
  compareInString(bet?.variant, outcome?.variant) &&
  compareInString(bet?.feedProvider, outcome?.feedProvider)
);

export const joinRooms = ({
  matches,
  liveSocket,
  preLiveSocket,
  liveEvent,
  preLiveEvent,
  isReconnect,
  isReconnectLive
}) => {
  if (matches?.length) {
    const livematches = matches.filter((match) => match.isLive);
    const preLivematches = matches.filter((match) => !match.isLive);
    const liveEventNames = livematches.map((match) => {
      const matchRoomId = `${match?.sportId}${match?.tournamentId}${match?.matchId}`;
      const eventName = match?.isLive
        ? `${liveEvent}/${matchRoomId}`
        : `${preLiveEvent}/${matchRoomId}`;
      return eventName;
    });

    const preLiveEventNames = preLivematches.map((match) => {
      const matchRoomId = `${match?.sportId}${match?.tournamentId}${match?.matchId}`;
      const eventName = match?.isLive
        ? `${liveEvent}/${matchRoomId}`
        : `${preLiveEvent}/${matchRoomId}`;
      return eventName;
    });
    if (!isReconnect) {
      liveEventNames?.length && liveSocket.emit("joinroom", liveEventNames);
      preLiveEventNames?.length &&
        preLiveSocket.emit("joinroom", preLiveEventNames);
    } else {
      liveEventNames?.length &&
        isReconnectLive &&
        liveSocket.emit("joinroom", liveEventNames);
      preLiveEventNames?.length &&
        !isReconnectLive &&
        preLiveSocket.emit("joinroom", preLiveEventNames);
    }
  }
};

export const leaveRooms = ({
  matches,
  liveSocket,
  preLiveSocket,
  liveEvent,
  preLiveEvent
}) => {
  if (matches.length) {
    const livematches = matches.filter((match) => match.isLive);
    const preLivematches = matches.filter((match) => !match.isLive);
    const liveEventNames = livematches.map((match) => {
      const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
      const eventName = match.isLive
        ? `${liveEvent}/${matchRoomId}`
        : `${preLiveEvent}/${matchRoomId}`;
      return eventName;
    });

    const preLiveEventNames = preLivematches.map((match) => {
      const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
      const eventName = match.isLive
        ? `${liveEvent}/${matchRoomId}`
        : `${preLiveEvent}/${matchRoomId}`;
      return eventName;
    });
    liveEventNames?.length && liveSocket.emit("leaveroom", liveEventNames);
    preLiveEventNames?.length &&
      preLiveSocket.emit("leaveroom", preLiveEventNames);
  }
};

export const isNotSportPage = (path) => {
  if (Object.values(SPORTBOOK_ROUTES).includes(path)) {
    return true;
  }
  return false;
};

export function getTeamImage (teams, extarctTeamType) {
  if (!teams || !teams?.length) {
    return "";
  }
  if (teams?.length) {
    const providerTeamimageData = teams?.filter(
      (team) => team?.type === extarctTeamType
    );
    if (providerTeamimageData?.length) {
      return providerTeamimageData?.[0]?.team?.imageUrl;
    }
  }
  return "";
}


export function processImageURL (imageUrl) {
  if (!imageUrl) {
    return null;
  }
  const regex = /https?:\/\/[^/]+\/(.+)/;
  const match = imageUrl.match(regex);
  if (match) {
    const extractUrl = match[1];
    return process.env.REACT_APP_CDN_IMAGE_URL + extractUrl;
  }
  return process.env.REACT_APP_CDN_IMAGE_URL + imageUrl;

}


export const useProgressiveImg = (lowQualitySrc, highQualitySrc, fetchPriority) => {
  const [src, setSrc] = React.useState(lowQualitySrc);
  React.useEffect(() => {
    setSrc(lowQualitySrc);
    const img = new Image();
    if (fetchPriority) {
      img.fetchPriority = fetchPriority;
    }
    img.src = highQualitySrc;
    img.onload = () => {
      setSrc(highQualitySrc);
    };
  }, [lowQualitySrc, highQualitySrc, fetchPriority]);
  return [src, { blur: src === lowQualitySrc }];
};


export const CustomImg = ({
  origSrc = "",
  tempSrc = "",
  className = "",
  fetchPriority = "",
  lazyLoad = true
}) => {
  const [src, { blur }] = useProgressiveImg(tempSrc, origSrc, fetchPriority);
  const showImage = !(blur && !tempSrc);

  return showImage ? (
    <img
      loading={blur ? "eager" : lazyLoad ? "lazy" : "eager"}
      // eslint-disable-next-line react/no-unknown-property
      fetchPriority={blur ? "auto" : fetchPriority || "auto"}
      alt=""
      src={src}
      className={className}
    // style={{
    // width: 200,
    // filter: blur ? "blur(20px)" : "none",
    // transition: blur ? "none" : "all 0.3s ease-out",
    // }}
    />
  ) : null;
};


// export const getTranslation = (key) => {
//   if (!key) {
//     return "";
//   }
//   const language = "en";
//   const translationKey = key.split(".");
//   if (translationKey.length !== 2) {
//     return "";
//   }
//   let translation = "";
//   if (language === "en") {
//     translation = translationsEN?.[translationKey[0]]?.[translationKey[1]];
//   }
//   if (language === "es") {
//     translation = translationsES?.[translationKey[0]]?.[translationKey[1]];
//   }
//   if (language === "pt") {
//     translation = translationsPT?.[translationKey[0]]?.[translationKey[1]];
//   }
//   return translation || "";
// };

export const getTranslation = (text) => i18next.t(text)
