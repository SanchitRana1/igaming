/* eslint-disable react-refresh/only-export-components */
import React, { memo, useMemo } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
// import { ArrowDotRightIcon } from '../../../../../assets/icons';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { getEventTeams } from '../../../../helpers/sportsBookHelper';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import StatsIcon from '../../../../assets/icons/Stats';
import LiveStreamIcon from '../../../../assets/icons/Live-Stream';
import Markets from './Markets';
import { navigateToPage } from '../../../../helpers/store-operations';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

dayjs.extend(relativeTime);
dayjs.extend(isSameOrAfter);

const MatchDetail = ({
  matchDate,
  teams,
  marketsLength,
  matchId,
  isLive,
  // isFav,
  providerMatchId,
  matchTime,
  matchStatus = '',
  countryName = '',
  matchDetails,
  betStatus,
}) => {
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(teams), [teams]);
  const formattedDate = useMemo(() => {
    const now = dayjs();
    const match = dayjs(matchDate);
    const base = match.format('MMM DD, hh:mm A');
    return match.isAfter(now) ? `${base} (${match.fromNow()})` : base;
  }, [matchDate]);
  const min = matchTime ? matchTime.split(':')[0] : '';
  const navigate = useNavigate();
  return (
    <Box
      className="sportsbook-odds-grid"
      sx={{ cursor: 'pointer' }}
      onClick={() =>
        navigateToPage(
          '/sportsbook/event',
          {
            matchId,
            // sportId,
            isLive,
            providerMatchId,
          },
          navigate
        )
      }
    >
      <Typography variant="h6" className="odds-date-time-text">
        <>
          {isLive ? (
            <>
              <Typography component="span" className="live-text">
                Live
              </Typography>
              <Typography
                component="span"
                className="live-status"
              >{`${matchStatus || ''} ${min ? `/ ${min}'` : ''}`}</Typography>
            </>
          ) : (
            formattedDate
          )}
          <Typography component="span" className="country-name">
            {countryName}
          </Typography>
        </>
      </Typography>

      <Box className="odds-teams-name-wrap">
        <Box className="odds-teams-name-box">
          <Typography variant="h5" className="odds-team-name">
            {homeTeamName}
          </Typography>
          <Typography variant="h5" className="odds-team-name">
            {awayTeamName}
          </Typography>
        </Box>

        <Box className="odds-options-box">
          <CustomButtonIcon>
            <StatsIcon />
          </CustomButtonIcon>
          <CustomButtonIcon>
            <LiveStreamIcon />
          </CustomButtonIcon>
        </Box>
      </Box>

      {/* <Box className="odds-btn-box">
                           <BetPlaceButton text={homeTeamName} value={4.6} />
                           <BetPlaceButton text={awayTeamName} value={3.4} />
                         </Box> */}
      {/* <Box className="odds-btn-box"> */}

      <Markets
        match={matchDetails}
        market={matchDetails?.matchMarkets[0] || matchDetails?.matchMarkets}
        betStatus={betStatus}
        isLive={isLive}
      />
      {/* </Box>  */}

      <Box
        className="odds-markets-count-box"
        onClick={(e) => {
          e.stopPropagation();
          navigateToPage(
            '/sportsbook/event',
            {
              matchId,
              // sportId,
              isLive,
              providerMatchId,
            },
            navigate
          );
        }}
      >
        <CustomButton buttonType="quaternary">{marketsLength === 0 ? marketsLength : `+${marketsLength}`}</CustomButton>
      </Box>
    </Box>
  );
};

export default memo(MatchDetail);
