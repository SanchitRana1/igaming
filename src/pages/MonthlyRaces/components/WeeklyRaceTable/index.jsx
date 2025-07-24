import React from 'react';
import { Box } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import WeeklyRaceTableWrapper from './style';
// import LevelOneIcon from '../../../../assets/icons/Level-One';
// import LevelTwoIcon from '../../../../assets/icons/Level-Two';
// import LevelThreeIcon from '../../../../assets/icons/Level-Three';
import LevelFourIcon from '../../../../assets/icons/Level-Four';
import LevelFiveIcon from '../../../../assets/icons/Level-Five';
import LevelSixIcon from '../../../../assets/icons/Level-Six';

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

const WeeklyRaceTable = () => {
  console.log();

  return (
    <WeeklyRaceTableWrapper className="weekly-races-table-wrapper">
      <Box className="weekly-races-table-section">
        <Box className="weekly-races-table-wrap">
          <CustomTable stickyHeader columns={columns} data={data} />
        </Box>
      </Box>
    </WeeklyRaceTableWrapper>
  );
};

export default WeeklyRaceTable;
