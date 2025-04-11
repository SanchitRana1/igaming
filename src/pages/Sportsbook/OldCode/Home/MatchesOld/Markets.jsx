import { Box, Button, Typography } from '@mui/material';
import React from 'react';
import { UNDER_OVER_PAIR_MARKET_ID } from '../../../../../utils/constants';

const Markets = ({ markets }) => {
  let otherMarkets = [];
  // const totalMarket = markets.find((mrkt) =>
  //   UNDER_OVER_PAIR_MARKET_ID.includes(Number(mrkt?.market?.providerMarketId))
  // );

  for (let count = 0; count < markets.length; count += 1) {
    const mrkt = markets[count];
    if (UNDER_OVER_PAIR_MARKET_ID.includes(Number(mrkt?.market?.providerMarketId))) {
      otherMarkets = [mrkt];
      break;
    }
    if (otherMarkets.length <= 2) {
      otherMarkets.push(mrkt);
    }
  }

  return (
    <>
      <Box className="odds-container">
        {otherMarkets.map((market) => {
          const isTwoColumn = !!market?.specifier;

          return (
            <Box className={`odds-box ${isTwoColumn ? 'two-column-market' : ''}`}>
              <Button>
                <Typography variant="subtitle1">1</Typography>
                <Typography variant="subtitle2">+120</Typography>
              </Button>
              <Button>
                <Typography variant="subtitle1">2</Typography>
                <Typography variant="subtitle2">+120</Typography>
              </Button>
              <Button>
                <Typography variant="subtitle1">3</Typography>
                <Typography variant="subtitle2">+120</Typography>
              </Button>
              <Button>
                <Typography variant="subtitle1">4</Typography>
                <Typography variant="subtitle2">+120</Typography>
              </Button>
              <Button>
                <Typography variant="subtitle1">5</Typography>
                <Typography variant="subtitle2">+120</Typography>
              </Button>
              <Button>
                <Typography variant="subtitle1">6</Typography>
                <Typography variant="subtitle2">+120</Typography>
              </Button>
            </Box>
          );
        })}
      </Box>
      <Button className="more-markets-btn">
        <Typography variant="subtitle1">Markets</Typography>
        <Typography variant="subtitle2">+32</Typography>
      </Button>
    </>
  );
};

export default Markets;
