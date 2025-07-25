import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomLinearProgress from '../CustomLinearProgress';
import RankingProgressCardWrapper from './style';

const RankingProgressCard = () => {
  const value = 50; // Example value for progress

  return (
    <RankingProgressCardWrapper className="ranking-progress-card-wrapper">
      <Box className="header-box">
        <Typography variant="h6" className="header-text">
          Ranking Progress
        </Typography>
      </Box>
      <Box className="body-box">
        <Box className="progress-text-box">
          <Typography component="span" className="wagered-text">
            $29.90 / <Typography component="span">$4,000.00</Typography>{' '}
            <Typography component="div" className="chip-text">
              Wagered
            </Typography>
          </Typography>
          <Typography component="span" className="progress-text">
            {value}%
          </Typography>
        </Box>

        <CustomLinearProgress value={value} />

        <Box className="ranking-text-box">
          <Typography component="span" className="text">
            Unranked
          </Typography>
          <Typography component="span" className="ranking-text">
            <img src="../../../../public/assets/images/stock-images/rank-bronze.webp" alt="Icon" />
            Bronze 1
          </Typography>
        </Box>
      </Box>
    </RankingProgressCardWrapper>
  );
};

export default RankingProgressCard;
