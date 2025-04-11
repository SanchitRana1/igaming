/* eslint-disable react-refresh/only-export-components */
import React, { memo, useMemo } from 'react';
import dayjs from 'dayjs';
// import { ArrowDotRightIcon } from '../../../../../assets/icons';
import { getEventTeams } from '../../../../../helpers/sportsBookHelper';
import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOddsSection';

const MatchDetail = ({
  matchDate,
  teams,
  marketsLength,
  matchId,
  isLive,
  isFav,
  providerMatchId,
  matchTime,
  matchStatus = '',
  countryName = '',
  matchDetails,
  betStatus,
}) => {
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(teams), [teams]);
  const formattedDate = useMemo(() => dayjs(matchDate).format('MMM DD, HH:mm'), [matchDate]);
  const min = matchTime ? matchTime.split(':')[0] : '';

  return (
    <>
      {/* <CardHeader
        action={
          <>

            <FavMatchButton className="fav-icon" matchId={matchId} favorite={isFav} />
            <Button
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
              // endIcon={<ArrowDotRightIcon />}
            >
              {marketsLength === 0 ? marketsLength : `+${ marketsLength }`}
            </Button>
          </>
        }
        title={
          <>
            {isLive ? (
              <>
                <span className="live-text">Live</span>
                <span className="live-status">{`${ matchStatus || '' } ${ min ? `/ ${ min }'` : '' }`}</span>
              </>
            ) : (
              formattedDate
            )}
            <span className="country-name">{countryName}</span>
          </>
        }
      />
      <CardContent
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
        <Box className="opponents-box">
          <Box className="team-box">
            <Box className="team-logo-box">
              <Avatar sx={{ width: 50, height: 50, textTransform: 'uppercase', background: '#9ba8b4' }}>
                {homeTeamName?.[ 0 ] || ''}
                {homeTeamName?.[ 1 ] || ''}
              </Avatar>
            </Box>
            <Typography variant="h6" className="team-name">
              {homeTeamName || ''}
            </Typography>
          </Box>
          <Typography variant="h5" className="vs-text">
            VS
          </Typography>
          <Box className="team-box">
            <Box className="team-logo-box">
              <Avatar sx={{ width: 50, height: 50, textTransform: 'uppercase', background: '#9ba8b4' }}>
                {awayTeamName[ 0 ]}
                {awayTeamName[ 1 ]}
              </Avatar>
            </Box>
            <Typography variant="h6" className="team-name">
              {awayTeamName || ''}
            </Typography>
          </Box>
        </Box>
      </CardContent> */}
      <SportsbookOdsSection
        title={matchDetails?.tournaments?.tournamentName?.en}
        matchId={matchId}
        marketsLength={marketsLength}
        matchDate={matchDate}
        matchStatus={matchStatus}
        favorite={isFav}
        teams={teams}
        providerMatchId={providerMatchId}
        homeTeamName={homeTeamName}
        awayTeamName={awayTeamName}
        formattedDate={formattedDate}
        min={min}
        matchTime={matchTime}
        countryName={countryName}
        isLive={isLive}
        matchDetails={matchDetails}
        betStatus={betStatus}
      />
    </>
  );
};

export default memo(MatchDetail);
