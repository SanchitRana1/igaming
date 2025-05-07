import { Box, IconButton, Typography } from '@mui/material';
import React from 'react';
// import { LinkChainIcon, TelegramIcon, TwitterIcon } from '../../../../assets/icons';

const ShareBets = () => (
  <Box className="share-btn-box">
    <Typography variant="caption">Share your Bet</Typography>
    <Box className="btn-box">
      <IconButton>LinkChainIcon </IconButton>
      <IconButton>TelegramIcon </IconButton>
      <IconButton>TwitterIcon </IconButton>
    </Box>
  </Box>
);

export default ShareBets;
