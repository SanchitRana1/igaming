import React from 'react';
import { Box, Typography } from '@mui/material';
import CurrencyName from '../../../../components/UI-kit/CurrencyIcon';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import MenuDotIcon from '../../../../assets/icons/Menu-Dot';
import DotCircleIcon from '../../../../assets/icons/DotCircleIcon';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import { MyBetsCardWrapper } from './style';

const MyBetsCard = () => {
  console.log();

  return (
    <MyBetsCardWrapper className="my-bets-card">
      <Box className="card-header">
        <Typography component="span" className="header-label">
          Win
        </Typography>
        <Typography variant="h5" className="heading-text">
          6:53 PM 7/16/2025
        </Typography>
        <CustomButtonIcon className="view-more-btn">
          <MenuDotIcon />
        </CustomButtonIcon>
      </Box>

      <Box className="card-body">
        <Box className="card-body-inner">
          {[...Array(2)].map((_, index) => (
            <Box className="card-body-content-wrap" key={index}>
              <Box className="card-body-content-box">
                <Box className="team-name-box">
                  <Box className="icon-box">
                    <DotCircleIcon />
                  </Box>
                  <Typography variant="h5" className="team-name">
                    Nanda, Govind - Shapovalow, Denis
                  </Typography>
                </Box>

                <Typography variant="h6" className="date-time-text">
                  Wed, Jul 16 8:00 PM
                </Typography>

                <Typography variant="h6" className="winner-text">
                  Winner
                </Typography>

                <Box className="winner-team-box">
                  <Box className="icon-box">
                    <CircleCheckIcon />
                  </Box>
                  <Typography variant="h5" className="winner-team-name">
                    Shapovalow, Denis
                  </Typography>

                  <Typography variant="h5" className="winner-odds-text">
                    1:19
                  </Typography>
                </Box>

                <Typography commponent="span" className="score-text">
                  0-2
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box className="card-footer">
        <Box className="cashout-list-text-wrap">
          <Box className="text-box">
            <Typography component="span" className="text-left">
              Odds
            </Typography>
            <Typography component="span" className="text-right odds-text">
              1.20
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="text-left">
              Betski
            </Typography>
            <Typography component="span" className="text-right">
              0.200100000 ETH
              <Box className="currency-name-box">
                <CurrencyName sx={{ height: 'unset', padding: '0' }} />
                {/* <img src="https://nowpayments.io/images/coins/btc.svg" alt="Currency" /> */}
              </Box>
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="text-left">
              Payout
            </Typography>
            <Typography component="span" className="text-right text-highlight">
              0.235480000 ETH
              <Box className="currency-name-box">
                <CurrencyName sx={{ height: 'unset', padding: '0' }} />
                {/* <img src="https://nowpayments.io/images/coins/btc.svg" alt="Currency" /> */}
              </Box>
            </Typography>
          </Box>
        </Box>
      </Box>
    </MyBetsCardWrapper>
  );
};

export default MyBetsCard;
