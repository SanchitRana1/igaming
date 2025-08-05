import React from 'react';
import { Box, Typography } from '@mui/material';
import ClaimedBonusesTooltipWrapper from './style';

const ClaimedBonusesTooltip = () => {
  console.log();

  return (
    <ClaimedBonusesTooltipWrapper className="claimed-bonuses-tooltip-wrapper">
      <Typography variant="h6" className="title-text">
        Bonuses from:
      </Typography>
      <Box className="list-items">
        <Typography className="list-text">Bonus Codes</Typography>
        <Typography className="list-text">Races</Typography>
        <Typography className="list-text">Challenges</Typography>
        <Typography className="list-text">Raffles</Typography>
        {/* <Typography className="list-text">Keys</Typography> */}
      </Box>
    </ClaimedBonusesTooltipWrapper>
  );
};

export default ClaimedBonusesTooltip;
