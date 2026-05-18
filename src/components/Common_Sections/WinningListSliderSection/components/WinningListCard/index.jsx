import React from 'react';
import { Box, Typography } from '@mui/material';
import WinningListCardWrapper from './style';
import CustomSkeleton from '../../../../Common_UI/CustomSkeleton';

const WinningListCard = (props) => {
  const { winningListImgSrc, userNameText, amountText, currency, loading, onClick, isPrivate } = props;
  const anonymous = '/assets/images/svg-images/anonymous.svg';
  return (
    <WinningListCardWrapper className="winning-list-card" onClick={onClick}>
      {loading ? (
        <>
          <Box className="img-box">
            <CustomSkeleton height="6.8rem" />
          </Box>
          <Box className="text-box">
            <CustomSkeleton variant="text" height="2rem" />
          </Box>
        </>
      ) : (
        <>
          <Box className="img-box">
            <img src={winningListImgSrc} alt="Thumbnail" />
          </Box>
          <Box className="text-box">
            <Typography variant="h6" className="user-name-text">
              {isPrivate ? (
                <Typography variant="h6" className="hidden">
                  <img src={anonymous} alt="anonymous" />
                  Hidden
                </Typography>
              ) : (
                userNameText
              )}
            </Typography>
            <Typography variant="h6" className="amount-text">
              <img src={currency || '/assets/images/stock-images/dollar-yellow.svg'} alt="currency" />
              <Typography component="span">{amountText}</Typography>
            </Typography>
          </Box>
        </>
      )}
    </WinningListCardWrapper>
  );
};

export default WinningListCard;
