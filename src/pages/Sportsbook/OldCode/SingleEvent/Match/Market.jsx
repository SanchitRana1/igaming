import React from 'react';
import MarketAccordian from './MarketAccordian';
import { checkIs2Column, formatMarket, formatMarketName } from '../../../../../helpers/sportsBookHelper';

const Market = ({ market, isLive, betStatus }) => {
  const formattedMarkets = formatMarket(market);

  return formattedMarkets.map((mrkt, index) => {
    const outcomeSpecifier = mrkt?.outcome?.[mrkt.outcome.length - 1]?.specialBetValue || '';
    const { is2Column, specifier } = checkIs2Column(mrkt?.matchMarket?.specifier);
    const marketName = formatMarketName(mrkt?.matchMarket?.marketName?.en, specifier?.[0] || null, outcomeSpecifier);

    return (
      <MarketAccordian
        // eslint-disable-next-line react/no-array-index-key
        key={`${index + marketName}`}
        market={mrkt}
        isMarketActive={mrkt?.status === 'active'}
        isLive={isLive}
        betStatus={betStatus}
        is2Column={is2Column}
        marketName={marketName}
        specifier={specifier}
        index={index}
      />
    );
  });
};

export default Market;
