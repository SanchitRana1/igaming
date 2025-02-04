/* eslint-disable react-refresh/only-export-components */
import { Avatar, Box, SvgIcon, Typography } from '@mui/material';
import React, { memo } from 'react';
import { LiveTextIcon } from '../../../../assets/icons';
import { getEventTeams, getFinalScore, getMatchTime } from '../../../../helpers/sportsBookHelper';

const MatchDetail = ({
  matchDate,
  teams,
  isLive,
  matchStatus = '',
  matchScore,
  matchTime = ' : ',
  countryName = '',
}) => {
  const matchDateTime = getMatchTime(matchDate);
  const { homeTeamName, awayTeamName } = getEventTeams(teams);
  const finalScore = getFinalScore(matchScore);
  const min = matchTime ? matchTime.split(':')[ 0 ] : '';

  return (
    <Box className="team-details-wrap">
      <Box display="flex" alignItems="center" flexDirection="column">
        {isLive ? (
          <>
            <SvgIcon component="div" className="live-match">
              <LiveTextIcon />
            </SvgIcon>
            <Typography variant="h6">{`${ matchStatus || '' } ${ min ? `/ ${ min }'` : '' }`}</Typography>
          </>
        ) : (
          <Typography color={isLive ? '#E82C2C' : ''} variant="h6">
            {`${ matchDateTime?.matchDate }, ${ matchDateTime?.dayString }`}
          </Typography>
        )}
        <Typography className="country-name" variant="h6">
          {countryName}
        </Typography>
      </Box>
      <Box className="team-details-container">
        <Box className="team-details-box">
          <Box className="team-box">
            <Box className="team-score-box">
              {isLive ? (
                <Typography variant="h1" className="match-score-text">
                  {finalScore?.[ 0 ] || ''}
                </Typography>
              ) : null}
              <Box className="team-logo-box">
                <Avatar sx={{ width: 60, height: 60, textTransform: 'uppercase', background: '#9ba8b4' }}>
                  {homeTeamName?.[ 0 ] || ''}
                  {homeTeamName?.[ 1 ] || ''}
                </Avatar>
              </Box>
            </Box>
            <Box className="team-text-box">
              <Typography variant="h6" className="team-name">
                {homeTeamName}
              </Typography>
              {/* {isLive ? (
                <Box className="score-box">
                  <Typography className="score-text">
                    <SkewCardIcon className="yellow-icon" /> 2
                  </Typography>
                  <Typography className="score-text">
                    <SkewCardIcon className="red-icon" /> 0
                  </Typography>
                  <Typography className="score-text">
                    <FlagIcon /> 3
                  </Typography>
                </Box>
              ) : null} */}
            </Box>
          </Box>
        </Box>
        {/* <Typography className="hyphen-text">-</Typography> */}
        <Typography noWrap variant="h4" className="vs-text">
          VS
        </Typography>
        <Box className="team-details-box">
          <Box className="team-box">
            <Box className="team-score-box">
              {isLive ? (
                <Typography variant="h1" className="match-score-text">
                  {finalScore?.[ 1 ] || ''}
                </Typography>
              ) : null}
              <Box className="team-logo-box">
                <Avatar sx={{ width: 60, height: 60, textTransform: 'uppercase', background: '#9ba8b4' }}>
                  {awayTeamName?.[ 0 ] || ''}
                  {awayTeamName?.[ 1 ] || ''}
                </Avatar>
              </Box>
            </Box>
            <Box className="team-text-box">
              <Typography variant="h6" className="team-name">
                {awayTeamName}
              </Typography>
              {/* {isLive ? (
                <Box className="score-box">
                  <Typography className="score-text">
                    <SkewCardIcon className="yellow-icon" /> 2
                  </Typography>
                  <Typography className="score-text">
                    <SkewCardIcon className="red-icon" /> 0
                  </Typography>
                  <Typography className="score-text">
                    <FlagIcon /> 3
                  </Typography>
                </Box>
              ) : null} */}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default memo(MatchDetail);
