/* eslint-disable no-unused-vars */
/* eslint-disable import/order */

import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import CustomBreadcrumbs from '../../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import ChevronRightIcon from '../../../../../assets/icons/Chevron-Right';
import { getEventTeams } from '../../../../../helpers/sportsBookHelper';
import CustomButton from '../../../../../components/Common_UI/CustomButton/CustomButton';
// import { Box, Typography } from '@mui/material';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import { useLocation, useNavigate } from 'react-router-dom';
import { navigateToPage } from '../../../../../helpers/store-operations';

dayjs.extend(relativeTime);
dayjs.extend(isSameOrAfter);

const PopperSearchContentMarkets = ({
  t,
  matchDate,
  teams,
  marketsLength,
  matchId,
  isLive,
  // isFav,
  providerMatchId,
  sportId,
  tournamentId,
  matchTime,
  matchStatus = '',
  countryName = '',
  // matchDetails,
  // betStatus,
  matchScore,
  homeTeam,
  awayTeam,
  matchName,
  breadcrumbsItems,
  maxBreadcrumbItems = 3,
  onCardClick,
  showMarketCount = false,
}) => {
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(teams), [teams]);
  const displayHomeTeam = homeTeamName || homeTeam || matchName || '';
  const displayAwayTeam = awayTeamName || awayTeam || '';
  const formattedDate = useMemo(() => {
    const now = dayjs();
    const match = dayjs(matchDate);
    const base = match.format('MMM DD, hh:mm A');
    return match.isAfter(now) ? `${base} (${match?.fromNow ? match.fromNow() : ''})` : base;
  }, [matchDate]);
  const min = matchTime ? matchTime.split(':')[0] : '';
  // const parsedScore = typeof matchScore === 'string' ? JSON.parse(matchScore) : matchScore;
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const fromTab = params.get('tab') || params.get('fromTab');
  const marketCount = Number(marketsLength || 0);

  const onClick = () => {
    if (onCardClick) {
      onCardClick();
      return;
    }
    navigateToPage(
      '/sportsbook/event',
      {
        matchId,
        isLive,
        providerMatchId,
        ...(fromTab ? { fromTab } : {}),
        ...(sportId ? { sportId } : {}),
        ...(tournamentId ? { tournamentId } : {}),
      },
      navigate
    );
  };
  return (
    <Box className="popper-search-content-markets-section">
      <Box className="popper-search-content-markets-box">
        <Box className="odds-teams-name-wrap">
          <Box className="odds-teams-name-box" onClick={onClick}>
            {displayHomeTeam && (
              <Box className="text-box">
                <Typography variant="h5" className="odds-team-name">
                  {displayHomeTeam}
                </Typography>
              </Box>
            )}

            {displayAwayTeam && (
              <Box className="text-box">
                <Typography variant="h5" className="odds-team-name">
                  {displayAwayTeam}
                </Typography>
              </Box>
            )}
          </Box>
          {showMarketCount && marketsLength !== undefined && marketsLength !== null && (
            <Box className="odds-markets-count-box">
              <CustomButton
                buttonType="secondary"
                className="markets-count-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onClick();
                }}
              >
                {marketCount === 0 ? marketCount : `+${marketCount}`}
              </CustomButton>
            </Box>
          )}
        </Box>
        {isLive ? (
          <Box className="status-box">
            <Typography component="span" className="live-label">
              {t('live')}
            </Typography>
            <Typography component="span" className="status-text">
              {`${matchStatus || ''} ${min ? `/ ${min}'` : ''}`}
            </Typography>
          </Box>
        ) : (
          <Typography component="span" className="status-text">
            {formattedDate}
          </Typography>
        )}

        <CustomBreadcrumbs
          items={breadcrumbsItems}
          separator={<ChevronRightIcon />}
          maxItems={maxBreadcrumbItems}
          allowLast
        />
      </Box>
    </Box>
  );
};

PopperSearchContentMarkets.propTypes = {
  homeTeam: PropTypes.string,
  awayTeam: PropTypes.string,
  matchName: PropTypes.string,
  sportId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  tournamentId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  // statusText: PropTypes.string,
  breadcrumbsItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
    })
  ).isRequired,
  maxBreadcrumbItems: PropTypes.number,
  onCardClick: PropTypes.func,
  marketsLength: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  showMarketCount: PropTypes.bool,
};

PopperSearchContentMarkets.defaultProps = {
  homeTeam: '',
  awayTeam: '',
  matchName: '',
  sportId: null,
  tournamentId: null,
  onCardClick: null,
  maxBreadcrumbItems: 3,
  marketsLength: 0,
  showMarketCount: false,
  // statusText: '',
};

export default PopperSearchContentMarkets;
