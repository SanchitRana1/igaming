import { Box, Card, CardContent, IconButton, Typography } from '@mui/material';
import React from 'react';
// import { CloseXIcon } from '../../../../assets/icons';

const System = () =>
  Array(10)
    .fill('')
    .map(() => (
      <Card className="betslip-card">
        <CardContent>
          <Box className="text-box">
            <Typography variant="subtitle1" className="text-1">
              F.C Barcelona
            </Typography>
            <Typography variant="subtitle2" className="text-2">
              FC Barcelona - real madrid
            </Typography>
            <Typography variant="subtitle1" className="text-3">
              @ 1.75
            </Typography>
          </Box>
          <Box className="amount-box">
            <Typography variant="subtitle1" className="text-1">
              $
            </Typography>
            <Typography variant="subtitle2" className="text-2">
              24
            </Typography>
          </Box>
          <IconButton className="close-btn">CloseXIcon </IconButton>
        </CardContent>
      </Card>
    ));

export default System;
