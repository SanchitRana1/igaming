import React from 'react';
import { Box, Typography } from '@mui/material';
import TrophyIcon from '../../../../../assets/icons/Trophy';
import TipDistributionWrapper from './style';

const imgPath = '/assets/images/stock-images/';

const tipDistributionList = [
  {
    userText: 'Darkemen',
    userIcon: `${imgPath}pane-silver-img.webp`,
    amountText: '$12.00',
  },
  {
    userText: 'Pokerhalf',
    userIcon: `${imgPath}pane-diamond-img.webp`,
    amountText: '$12.00',
  },
  {
    userText: 'Mikehunt',
    userIcon: `${imgPath}pane-silver-img.webp`,
    amountText: '$12.00',
  },
  {
    userText: 'DMoney12',
    userIcon: `${imgPath}pane-gold-img.webp`,
    amountText: '$12.00',
  },
  {
    userText: 'Teamvenom',
    userIcon: `${imgPath}pane-diamond-img.webp`,
    amountText: '$12.00',
  },
];

const TipDistribution = () => {
  console.log();

  return (
    <TipDistributionWrapper className="tip-distribution-wrapper">
      <Box className="tip-distribution-header-wrap">
        <Box className="tip-distribution-header-box">
          <Box className="icon-box">
            <TrophyIcon />
          </Box>

          <Typography variant="h6" className="text">
            Betski&#39;s
          </Typography>
        </Box>

        <Box className="total-amount-box">
          <Typography variant="h6" className="amount-text">
            $60.00
          </Typography>

          <Typography variant="h6" className="label-text">
            Total Amount
          </Typography>
        </Box>
      </Box>

      <Box className="tip-distribution-box">
        {tipDistributionList.map((item, index) => {
          const { userText, userIcon, amountText } = item;

          return (
            <Box key={index} className="tip-distribution-list-item">
              <Box className="user-box">
                <Box className="user-icon-box">
                  <img src={userIcon} alt={userText} />
                </Box>
                <Typography variant="h6" className="user-text">
                  {userText}
                </Typography>
              </Box>

              <Typography variant="h6" className="amount-text">
                {amountText}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </TipDistributionWrapper>
  );
};

export default TipDistribution;
