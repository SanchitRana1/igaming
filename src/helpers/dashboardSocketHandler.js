import decompressSocketData from './decompressSocketData';
import { logData } from './helper';
import { updateDashboardMatches } from './sportsBookHelper';
import logging from '../utils/Logging';

// const dashboardSocketHandler = async (data, setterFunc, msgNumber) => {
const dashboardSocketHandler = async (data, setterFunc, msgNumber) => {
  const decompressedData = await decompressSocketData(data);
  // console.log(decompressedData, 'decompressedData')
  //
  if (logging.sportsbookLog) {
    logData(decompressedData.data);
  }
  // const messageNumber = decompressedData?.data?.messageNumber || 0;

  // if (+messageNumber >= msgNumber.current || decompressedData?.data?.type === 'betstop') {
  // if (+messageNumber !== 0) {
  //   // eslint-disable-next-line no-param-reassign
  //   msgNumber.current = +messageNumber;
  // }
  let updateData = false;

  if (
    decompressedData?.data?.type === 'betstop' &&
    decompressedData?.data?.messageNumber &&
    +decompressedData.data.messageNumber >= msgNumber.current
  ) {
    updateData = true;
  }
  if (!(decompressedData?.data?.type === 'betstop')) {
    updateData = true;
  }
  if (updateData) {
    // eslint-disable-next-line no-param-reassign
    msgNumber.current = +decompressedData.data.messageNumber;

    if (decompressedData.data.type !== 'transition') {
      setterFunc((currentMatch) => {
        const updatedMatch = updateDashboardMatches(currentMatch, decompressedData.data);
        return updatedMatch;
      });
    }
  }
  // }
};

const disableMarketAndOutcomes = (market) => {
  if (!market) return null;
  const tempMarket = { ...market };
  tempMarket.status = 'inactive';
  tempMarket.outcome = market?.outcome.map((odd) => ({ ...odd, active: false }));
  return tempMarket;
};

const singleEventdisableMarketAndOutcomes = ({ markets, marketIds }) => {
  const tempMarkets = { ...markets };
  for (let marketCount = 0; marketCount < marketIds.length; marketCount += 1) {
    const marketId = marketIds[ marketCount ];
    const market = { ...tempMarkets[ marketId ] };
    market.status = 'inactive';
    market.outcome = market?.outcome.map((odd) => ({ ...odd, active: false }));
    tempMarkets[ marketId ] = market;
  }
  return tempMarkets;
};

export { dashboardSocketHandler, disableMarketAndOutcomes, singleEventdisableMarketAndOutcomes };
