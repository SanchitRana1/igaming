import React from 'react';
import { Box } from '@mui/material';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import RankingIcon from '../../assets/icons/Ranking';
import LeaderboardTable from './components/LeaderboardTable';
import LeaderboardWrapper from './style';

const Leaderboard = () => {
  console.log();

  return (
    <LeaderboardWrapper className="leaderboard-wrapper">
      <Box className="leaderboard-page-wrap">
        <Box className="leaderboard-section">
          <Box className="leaderboard-wrap">
            <CustomSectionHeading headingIcon={<RankingIcon />} headingText="Leaderboard" />

            <Box className="leaderboard-box">
              <LeaderboardTable />
            </Box>
          </Box>
        </Box>
      </Box>
    </LeaderboardWrapper>
  )
};

export default Leaderboard;
