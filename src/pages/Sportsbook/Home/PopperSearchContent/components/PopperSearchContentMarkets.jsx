import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import CustomBreadcrumbs from '../../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import ChevronRightIcon from '../../../../../assets/icons/Chevron-Right';

const PopperSearchContentMarkets = ({ homeTeam, awayTeam, statusText, breadcrumbsItems }) => {
  console.log();

  return (
    <Box className="popper-search-content-markets-section">
      <Box className="popper-search-content-markets-box">
        <Box className="odds-teams-name-wrap">
          <Box className="odds-teams-name-box">
            <Box className="text-box">
              <Typography variant="h5" className="odds-team-name">
                {homeTeam}
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h5" className="odds-team-name">
                {awayTeam}
              </Typography>
            </Box>
          </Box>
        </Box>

        {statusText && (
          <Typography variant="h6" className="status-text">
            {statusText}
          </Typography>
        )}

        <CustomBreadcrumbs items={breadcrumbsItems} separator={<ChevronRightIcon />} maxItems={3} />
      </Box>
    </Box>
  );
};

PopperSearchContentMarkets.propTypes = {
  homeTeam: PropTypes.string.isRequired,
  awayTeam: PropTypes.string.isRequired,
  statusText: PropTypes.string,
  breadcrumbsItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
    })
  ).isRequired,
};

PopperSearchContentMarkets.defaultProps = {
  statusText: '',
};

export default PopperSearchContentMarkets;
