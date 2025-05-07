import { AccordionSummary, Box, Skeleton, Typography } from '@mui/material';
import React from 'react';
// import { CaretDownIcon } from '../../../../assets/icons';

const TournamentDetail = ({ tournamentName = '', count = 0, loading = false }) => (
  <AccordionSummary aria-controls="panel1-content" id="panel1-header">
    <Box className="heading-leagues-box">
      <Box className="img-box">
        {!loading ? (
          <img src="/assets/images/stock-images/country-flags/spain.png" alt="Flag" />
        ) : (
          <Skeleton variant="circular" />
        )}
      </Box>
      <Box className="text-box">
        <Typography variant="subtitle1">{!loading ? tournamentName : <Skeleton width={100} />}</Typography>
        {!loading ? <Typography variant="subtitle2">{count}</Typography> : null}
        {/* <CaretDownIcon /> */}
      </Box>
    </Box>
  </AccordionSummary>
);

export default TournamentDetail;
