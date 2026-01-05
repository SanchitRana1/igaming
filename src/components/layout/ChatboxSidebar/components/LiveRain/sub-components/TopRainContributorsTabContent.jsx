import React from 'react';
import { Box, Typography } from '@mui/material';

const imgPath = '/assets/images/stock-images/';

const userList = [
  {
    userNameText: 'Rawat1907',
    userIcon: `${imgPath}pane-gold-img.webp`,
    amountText: '$65.00k',
  },
  {
    userNameText: 'Checko1991',
    userIcon: `${imgPath}pane-silver-img.webp`,
    amountText: '$65.00k',
  },
  {
    userNameText: 'SupportMike',
    userIcon: `${imgPath}pane-bronze-img.webp`,
    amountText: '$65.00k',
  },
];

const TopRainContributorsTabContent = () => {
  console.log();

  return (
    <Box className="top-rain-contributors-box">
      {userList.map((item, index) => {
        const { userNameText, userIcon, amountText } = item;

        return (
          <Box key={index} className="top-rain-contributors-list-item">
            <Box className="user-box">
              <Box className="user-icon-box">
                <img src={userIcon} alt={userNameText} />
              </Box>
              <Typography variant="h6" className="user-text">
                {userNameText}
              </Typography>
            </Box>

            <Typography variant="h6" className="amount-text">
              {amountText}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

export default TopRainContributorsTabContent;
