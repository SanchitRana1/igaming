import React from 'react';
import { Box, Card } from '@mui/material';
import CustomSkeleton from '../../../Common_UI/CustomSkeleton';

const OpenBetsLoader = () =>
  Array(10)
    .fill('')
    .map(() => (
      <Card className="open-bets-card">
        <Box className="card-header">
          <CustomSkeleton variant="text" height="1.25rem" />
        </Box>

        <Box className="card-body">
          <CustomSkeleton variant="text" height="1.25rem" />
          <CustomSkeleton height="2.5rem" />
          <CustomSkeleton variant="text" height="1rem" />
          <CustomSkeleton variant="text" height="1rem" />
          <CustomSkeleton variant="text" height="1rem" />
          <CustomSkeleton height="2.5rem" />
        </Box>
      </Card>
    ));

export default OpenBetsLoader;
