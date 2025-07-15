import React from 'react';
import { Box, Typography } from '@mui/material';
import OtherBonusesTooltipWrapper from './style';

const OtherBonusesTooltip = () => {
  console.log();

  return (
    <OtherBonusesTooltipWrapper className="other-bonuses-tooltip-wrapper">
      <Typography variant="h6" className="title-text">
        Bonuses from:
      </Typography>
      <Box className="list-items">
        <Typography className="list-text">Bonus Codes</Typography>
        <Typography className="list-text">Races</Typography>
        <Typography className="list-text">Challenges</Typography>
        <Typography className="list-text">Raffles</Typography>
        <Typography className="list-text">Keys</Typography>
      </Box>
    </OtherBonusesTooltipWrapper>
  );
};

export default OtherBonusesTooltip;
