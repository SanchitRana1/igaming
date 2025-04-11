import { Box, Collapse, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';

const TotalOdds = () => {
  const { totalOdds, isCombo } = useSelector((state) => state.sportsbook.betslip);

  return (
    <Collapse in={isCombo} unmountOnExit mountOnEnter>
      <Box className="text-box">
        <Typography variant="subtitle1" className="text-1">
          Odds
        </Typography>
        <Typography variant="subtitle2" className="text-2">
          &nbsp;{Number(totalOdds) || 0}
        </Typography>
      </Box>
    </Collapse>
  );
};

export default TotalOdds;
