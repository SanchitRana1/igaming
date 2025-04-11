import { Box, Card, CardContent, Skeleton, Typography } from '@mui/material';
import React from 'react';

const OpenBetsLoader = () =>
  Array(10)
    .fill('')
    .map(() => (
      <Card className="betslip-card">
        <CardContent>
          <Box className="text-box">
            <Typography variant="subtitle1" className="text-1">
              <Skeleton />
            </Typography>
            <Typography variant="subtitle2" className="text-2">
              <Skeleton />
            </Typography>
            <Typography variant="subtitle1" className="text-3">
              <Skeleton />
            </Typography>
          </Box>
          <Box className="amount-box">
            <Skeleton />
          </Box>
        </CardContent>
      </Card>
    ));

export default OpenBetsLoader;
