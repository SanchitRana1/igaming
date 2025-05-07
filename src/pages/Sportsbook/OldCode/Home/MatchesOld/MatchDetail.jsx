import React from 'react';
import {
  Box,
  // IconButton,
  Typography,
} from '@mui/material';
import dayjs from 'dayjs';
// import { SignalIcon } from '../../../../assets/icons';

const MatchDetail = ({ i18n, matchDate, teams }) => (
  <Box className="match-details-box">
    <Typography variant="body1" className="date-time-text">
      {dayjs(matchDate).format('MMM DD, HH:mm')}
    </Typography>
    {/* <IconButton>
      <SignalIcon />
    </IconButton> */}
    <Box className="team-details-wrap">
      <Box className="team-details-container">
        <Box className="team-details-box">
          <Box className="team-box">
            <Box className="team-logo-box">
              <img src="/assets/images/stock-images/team1.svg" alt="Team Logo" />
            </Box>
            <Typography variant="h6" className="team-name">
              {teams?.[0]?.team?.teamName[i18n.language] || ''}
            </Typography>
          </Box>
          {/* <Box className="score-box">
      <Typography className="score-text">
        <SkewCardIcon className="yellow-icon" /> 2
      </Typography>
      <Typography className="score-text">
        <SkewCardIcon className="red-icon" /> 0
      </Typography>
      <Typography className="score-text">
        <FlagIcon /> 3
      </Typography>
    </Box> */}
        </Box>

        <Box className="team-details-box">
          <Box className="team-box">
            <Box className="team-logo-box">
              <img src="/assets/images/stock-images/team2.svg" alt="Team Logo" />
            </Box>
            <Typography variant="h6" className="team-name">
              {teams?.[1]?.team?.teamName[i18n.language] || ''}
            </Typography>
          </Box>
          {/* <Box className="score-box">
      <Typography className="score-text">
        <SkewCardIcon className="yellow-icon" /> 2
      </Typography>
      <Typography className="score-text">
        <SkewCardIcon className="red-icon" /> 0
      </Typography>
      <Typography className="score-text">
        <FlagIcon /> 3
      </Typography>
    </Box> */}
        </Box>
      </Box>
    </Box>
  </Box>
);

export default MatchDetail;
