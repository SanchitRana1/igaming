/* eslint-disable no-unused-vars */
/* eslint-disable import/order */

import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import CustomBreadcrumbs from '../../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import ChevronRightIcon from '../../../../../assets/icons/Chevron-Right';
import { getEventTeams } from '../../../../../helpers/sportsBookHelper';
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
  matchTime,
  matchStatus = '',
  countryName = '',
  // matchDetails,
  // betStatus,
  matchScore,
  homeTeam,
  awayTeam,
  breadcrumbsItems,
}) => {
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(teams), [teams]);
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

  const onClick = () =>
    navigateToPage(
      '/sportsbook/event',
      {
        matchId,
        isLive,
        providerMatchId,
        ...(fromTab ? { fromTab } : {}),
      },
      navigate
    );
  return (
    <Box className="popper-search-content-markets-section">
      <Box className="popper-search-content-markets-box">
        <Box className="odds-teams-name-wrap">
          <Box className="odds-teams-name-box" onClick={onClick}>
            <Box className="text-box">
              <Typography variant="h5" className="odds-team-name">
                {homeTeamName}
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h5" className="odds-team-name">
                {awayTeamName}
              </Typography>
            </Box>
          </Box>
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

        <CustomBreadcrumbs items={breadcrumbsItems} separator={<ChevronRightIcon />} maxItems={3} allowLast />
      </Box>
    </Box>
  );
};

PopperSearchContentMarkets.propTypes = {
  homeTeam: PropTypes.string.isRequired,
  awayTeam: PropTypes.string.isRequired,
  // statusText: PropTypes.string,
  breadcrumbsItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
    })
  ).isRequired,
};

PopperSearchContentMarkets.defaultProps = {
  // statusText: '',
};

export default PopperSearchContentMarkets;
