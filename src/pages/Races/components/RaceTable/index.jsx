import React from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
// import LevelOneIcon from '../../../../assets/icons/Level-One';
// import LevelTwoIcon from '../../../../assets/icons/Level-Two';
// import LevelThreeIcon from '../../../../assets/icons/Level-Three';
import LevelFourIcon from '../../../../assets/icons/Level-Four';
import LevelFiveIcon from '../../../../assets/icons/Level-Five';
import LevelSixIcon from '../../../../assets/icons/Level-Six';
import RaceTableWrapper from './style';

const columns = [
  { id: '#', label: '#' },
  { id: 'player', label: 'Player' },
  { id: 'wagered-amount', label: 'Wagered Amount' },
  { id: 'reward', label: 'Reward', align: 'right' },
];

const data = [
  {
    '#': (
      <Box className="ranking-icon-box">
        <img src="/assets/images/stock-images/ranking-img-01.webp" alt="icon" />
      </Box>
    ),
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': (
      <Box className="ranking-icon-box">
        <img src="/assets/images/stock-images/ranking-img-02.webp" alt="icon" />
      </Box>
    ),
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': (
      <Box className="ranking-icon-box">
        <img src="/assets/images/stock-images/ranking-img-03.webp" alt="icon" />
      </Box>
    ),
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': (
      <Box className="ranking-icon-box">
        <LevelFourIcon />
      </Box>
    ),
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': (
      <Box className="ranking-icon-box">
        <LevelFiveIcon />
      </Box>
    ),
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': (
      <Box className="ranking-icon-box">
        <LevelSixIcon />
      </Box>
    ),
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
];

const RaceTable = () => {
  console.log();

  return (
    <RaceTableWrapper className="races-table-wrapper">
      <Box className="races-table-section">
        <Box className="races-table-wrap">
          <CustomTable stickyHeader columns={columns} data={data} />

          <Box className="status-wrap">
            <Box className="status-box">
              <CustomTextField
                inputType="textField"
                inputLabel="Your Status"
                value="$0.00"
                disabled
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      Wager:
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Typography variant="body1" className="para-text">Wager Required to make the Leaderboard</Typography>
            <Typography variant="h6" className="amount-text">$123,456.00</Typography>
          </Box>
        </Box>
      </Box>
    </RaceTableWrapper>
  );
};

export default RaceTable;
