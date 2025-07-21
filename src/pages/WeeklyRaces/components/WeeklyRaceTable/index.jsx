import React from 'react';
import { Box } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import WeeklyRaceTableWrapper from './style';
import LevelOneIcon from '../../../../assets/icons/Level-One';
import LevelTwoIcon from '../../../../assets/icons/Level-Two';
import LevelThreeIcon from '../../../../assets/icons/Level-Three';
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
    '#': <LevelOneIcon />,
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': <LevelTwoIcon />,
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': <LevelThreeIcon />,
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': <LevelFourIcon />,
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': <LevelFiveIcon />,
    player: 'Player Name',
    'wagered-amount': '$50.259,8856',
    reward: '$2,000',
  },
  {
    '#': <LevelSixIcon />,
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
