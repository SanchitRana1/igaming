import React from 'react';
import { Box, Typography } from '@mui/material';

const CardDepositMethod = () => {
  console.log();

  return (
    <Box className="card-deposit-method">
      <Box className="img-box">
        <img src="/assets/images/stock-images/deposit-methods-img.webp" alt="Deposit Method" />
      </Box>

      <Box className="text-box">
        <Typography variant="h5" className="method-name">
          Method Name
        </Typography>
        <Typography variant="h6" className="amount-range">
          100 - 1000
        </Typography>
        <Typography variant="h6" className="eta-text">
          EAT: 5 min
        </Typography>
      </Box>

      <Typography component="span" className="card-label">
        Label Name
      </Typography>
    </Box>
  );
};

export default CardDepositMethod;
