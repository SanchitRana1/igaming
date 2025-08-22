import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import LeaderboardTableWrapper from './style';

const LeaderboardTable = ({ columns, data, loading }) => {
  const currencyIcon = '/assets/images/stock-images/currency-bitcoin-img.webp';

  return (
    <LeaderboardTableWrapper className="leaderboard-table-wrapper">
      <Box className="currency-rank-box">
        <Typography className="label-text">Current rank: #</Typography>

        <Box className="rant-text-box">
          <Box className="rant-text-box-inner">
            <Typography className="sub-label-text">Total Wagered:</Typography>
            <Typography className="amount-text">
              <img src={currencyIcon} alt="icon" />
              0.00
            </Typography>
          </Box>

          <Box className="rant-text-box-inner">
            <Typography className="sub-label-text">XP:</Typography>
            <Typography className="amount-text">
              <img src={currencyIcon} alt="icon" />
              0.00
            </Typography>
          </Box>
        </Box>
      </Box>

      <CustomTable stickyHeader columns={columns} data={data} loading={loading} />
    </LeaderboardTableWrapper>
  );
};

export default LeaderboardTable;
