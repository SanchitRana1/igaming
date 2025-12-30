import { Box, Collapse, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';

const TotalOdds = () => {
  const { totalOdds, isCombo } = useSelector((state) => state.sportsbook.betslip);

  return (
    <Collapse in={isCombo} unmountOnExit mountOnEnter>
      <Box className="text-box">
        <Typography component="span" className="text-left">
          Odds
        </Typography>
        <Typography component="span" className="text-right">
          {Number(totalOdds) || 0}
        </Typography>
      </Box>
    </Collapse>
  );
};

export default TotalOdds;
