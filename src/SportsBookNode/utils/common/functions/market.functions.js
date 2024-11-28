import {
  onex2Type,
  rangeBasedmarkets,
  selectionBasedMarketWithSpace,
  totalMarkets
} from "../constants";

export function getMarketRegex(marketData) {
  let regex = / /;
  const market = marketData?.market?.[0];
  if (!market) return regex;
  if (
    rangeBasedmarkets[market?.isLive ? "LIVE" : "PRE"].includes(
      market?.isLive
        ? `${market?.providerMarketId  }_${  market?.subTypeId}`
        : `${market?.providerMarketId  }_`
    )
  ) {
    regex = /:/;
  } else if (
    selectionBasedMarketWithSpace[market?.isLive ? "LIVE" : "PRE"].includes(
      market?.isLive
        ? `${market?.providerMarketId  }_${  market?.subTypeId}`
        : `${market?.providerMarketId  }_`
    )
  ) {
    regex = /\s/;
  } else {
    regex = /[:&\-/]/;
  }
  return regex;
}
export function getOutcomeData(market) {
  const selectionData = [];
  const remainingOutcomes = [];
  market?.outcomes?.forEach((outcome) => {
    const splitedOutcome = outcome?.type?.split(getMarketRegex(market));
    if (splitedOutcome?.length > 1) {
      for (let i = 0; i < splitedOutcome?.length; i++) {
        if (!selectionData?.[i]?.length) {
          selectionData[i] = [];
        }
        const marketData = market?.market?.[0];
        const marketId =
          marketData?.providerMarketId && marketData?.subTypeId
            ? `${marketData?.providerMarketId  }_${  marketData?.subTypeId}`
            : `${marketData?.providerMarketId  }_`;
        const outcomeType = splitedOutcome?.[i].trim();
        const outcomeData = {
          value: parseFloat(outcomeType), // only used in range based
          label: parseFloat(outcomeType), // only used in range based
          type: outcomeType,
          specialBetValue: !(
            totalMarkets[market?.isLive ? "LIVE" : "PRE"]?.includes(marketId) &&
            onex2Type.includes(outcomeType)
          )
            ? outcome?.specialBetValue
            : ""
        };
        const isOutcomeDataExist = selectionData?.[i].findIndex(
          (existOutcomeData) =>
            existOutcomeData?.type === outcomeData?.type &&
            existOutcomeData?.specialBetValue === outcomeData?.specialBetValue
        );
        if (isOutcomeDataExist === -1) {
          selectionData?.[i]?.push(outcomeData);
        }
      }
    } else {
      remainingOutcomes.push(outcome);
    }
  });
  selectionData?.forEach((outcomes) => {
    outcomes?.sort((outcomeA, outcomeB) => outcomeA.value - outcomeB.value);
  });

  return {
    selectionData,
    remainingOutcomes
  };
}

export function getFilterOutcomeData(market, combineOddObj) {
  return market?.outcomes?.filter((outcome) => {
    let splitedOutcome = outcome?.type?.split(getMarketRegex(market));
    splitedOutcome = splitedOutcome?.map((part) => part.trim());

    if (
      splitedOutcome?.join("") === combineOddObj?.type &&
      outcome?.specialBetValue === combineOddObj?.specialBetValue
    )
      return true;
    return false;
  })?.[0];
}
