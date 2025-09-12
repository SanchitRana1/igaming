import React from 'react';
import { Box, Typography } from '@mui/material';
import WinningListCardWrapper from './style';

const WinningListCard = (props) => {
  const { winningListImgSrc, userNameText, amountText, currency } = props;

  return (
    <WinningListCardWrapper className="winning-list-card">
      <Box className="img-box">
        <img src={winningListImgSrc} alt="Thumbnail" />
      </Box>
      <Box className="text-box">
        <Typography variant="h6" className="user-name-text">
          {userNameText}
        </Typography>
        <Typography variant="h6" className="amount-text">
          <img src={currency || '/assets/images/stock-images/dollar-yellow.webp'} alt="currency" />
          <Typography component="span">{amountText}</Typography>
        </Typography>
      </Box>
    </WinningListCardWrapper>
  );
};

export default WinningListCard;
