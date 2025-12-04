/* eslint-disable react-refresh/only-export-components */
import React, { memo, useMemo } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
// import { ArrowDotRightIcon } from '../../../../../assets/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { getEventTeams } from '../../../../helpers/sportsBookHelper';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import StatsIcon from '../../../../assets/icons/Stats';
import LiveStreamIcon from '../../../../assets/icons/Live-Stream';
import Markets from './Markets';
import { navigateToPage } from '../../../../helpers/store-operations';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
// import CaretLeftIcon from '../../../../assets/icons/Caret-Left';

dayjs.extend(relativeTime);
dayjs.extend(isSameOrAfter);

const MatchDetail = ({
  t,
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
  matchScore,
}) => {
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(teams), [teams]);
  const formattedDate = useMemo(() => {
    const now = dayjs();
    const match = dayjs(matchDate);
    const base = match.format('MMM DD, hh:mm A');
    return match.isAfter(now) ? `${base} (${match?.fromNow ? match.fromNow() : ''})` : base;
  }, [matchDate]);
  const gridView = useSelector((state) => state.sportsbook.setting.gridView);
  const min = matchTime ? matchTime.split(':')[0] : '';
  const parsedScore = typeof matchScore === 'string' ? JSON.parse(matchScore) : matchScore;
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const fromTab = params.get('tab') || params.get('fromTab');
  return (
    <Box
      className="sportsbook-odds-grid"
      sx={{ cursor: 'pointer' }}
      onClick={() =>
        navigateToPage(
          '/sportsbook/event',
          {
            matchId,
            isLive,
            providerMatchId,
            ...(fromTab ? { fromTab } : {}),
          },
          navigate
        )
      }
    >
      <Box className="odds-match-about-box">
        {isLive ? (
          <Box className="status-box">
            <Typography component="span" className="live-label">
              {t('live')}
            </Typography>
            <Typography component="span" className="score-status">
              {`${matchStatus || ''} ${min ? `/ ${min}'` : ''}`}
            </Typography>
          </Box>
        ) : (
          <Typography component="span" className="odds-date-time-text">
            {formattedDate}
          </Typography>
        )}

        <Typography component="span" className="country-name">
          {countryName}
        </Typography>
      </Box>

      <Box className="odds-teams-name-wrap">
        <Box className="odds-teams-name-box">
          <Box className="text-box">
            <Typography variant="h5" className="odds-team-name">
              {homeTeamName}
            </Typography>
            {/* <CaretLeftIcon className="odds-arrow-icon" /> */}
          </Box>

          <Box className="text-box">
            <Typography variant="h5" className="odds-team-name">
              {awayTeamName}
            </Typography>
            {/* <CaretLeftIcon className="odds-arrow-icon" /> */}
          </Box>
        </Box>

        {isLive && parsedScore && (
          <Box className="odds-scores-wrap">
            {parsedScore?.periods?.map((set, index) => (
              <Box className="odds-score-box " key={index}>
                <Typography variant="h6" className="score-text ">
                  {set.homeScore}
                </Typography>
                <Typography variant="h6" className="score-text">
                  {set.awayScore}
                </Typography>
              </Box>
            ))}

            <Box className="odds-score-box ">
              {parsedScore?.ft && (
                <>
                  <Typography variant="h6" className="score-text highlighted-score">
                    {parsedScore.ft.split(':')[0]}
                  </Typography>
                  <Typography variant="h6" className="score-text highlighted-score">
                    {parsedScore.ft.split(':')[1]}
                  </Typography>
                </>
              )}
            </Box>
          </Box>
        )}

        <Box className="odds-options-box">
          <CustomTooltip title="Live Status" placement="right">
            <Box>
              <CustomButtonIcon>
                <StatsIcon />
              </CustomButtonIcon>
            </Box>
          </CustomTooltip>

          <CustomTooltip title="Live Stream" placement="right">
            <Box>
              <CustomButtonIcon>
                <LiveStreamIcon />
              </CustomButtonIcon>
            </Box>
          </CustomTooltip>
        </Box>
      </Box>

      {gridView ? (
        <Box className="three-view-wrap">
          {matchDetails?.matchMarkets?.map((item, idx) => (
            <Box key={idx} className={`three-view-box three-view-count-${idx + 1}`}>
              <Markets
                match={matchDetails}
                market={item}
                betStatus={betStatus}
                isLive={isLive}
                teamName={teams}
                providerMatchId={providerMatchId}
              />
            </Box>
          ))}
        </Box>
      ) : (
        <Markets
          match={matchDetails}
          market={matchDetails?.matchMarkets?.[0] || matchDetails?.matchMarkets}
          betStatus={betStatus}
          isLive={isLive}
          teamName={teams}
          providerMatchId={providerMatchId}
        />
      )}

      <Box className="odds-markets-count-box">
        <CustomButton
          buttonType="secondary"
          onClick={(e) => {
            e.stopPropagation();
            navigateToPage(
              '/sportsbook/event',
              {
                matchId,
                // sportId,
                isLive,
                providerMatchId,
                ...(fromTab ? { fromTab } : {}),
              },
              navigate
            );
          }}
          className="markets-count-btn"
        >
          {marketsLength === 0 ? marketsLength : `+${marketsLength}`}
        </CustomButton>
      </Box>
    </Box>
  );
};

export default memo(MatchDetail);
