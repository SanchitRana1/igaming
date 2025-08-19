import React from 'react';
import { Box } from '@mui/material';
import LeaderboardWrapper from './style';

const Leaderboard = () => (
    <LeaderboardWrapper className="leaderboard-wrapper">
      <Box className="leaderboard-page-wrap">
        <Box className="leaderboard-section">
          <Box className="leaderboard-wrap">
            <Box className="leaderboard-box">Leaderboard</Box>
          </Box>
        </Box>
      </Box>
    </LeaderboardWrapper>
  );

export default Leaderboard;
