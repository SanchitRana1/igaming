import React from 'react';
import { Box, Typography } from '@mui/material';

const CardDepositMethod = ({ event }) => (
  <Box className="card-deposit-method" onclick={() => {}}>
    <Box className="img-box">{event?.logo ? <img src={event?.logo} alt="Deposit Method" /> : null}</Box>

    <Box className="text-box">
      <Typography variant="h5" className="method-name">
        {event?.name}
      </Typography>
      {/* <Typography variant="h6" className="amount-range">
          100 - 1000
        </Typography> */}
      {/* <Typography variant="h6" className="eta-text">
          EAT: 5 min
        </Typography> */}
    </Box>

    <Typography component="span" className="card-label">
      {event?.name}
    </Typography>
  </Box>
);

export default CardDepositMethod;
