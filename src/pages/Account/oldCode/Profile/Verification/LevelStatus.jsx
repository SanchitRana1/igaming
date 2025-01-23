import React from 'react';
import { Skeleton } from '@mui/material';
import StatusChip from './StatusChip';
import { StatusLoaderWrapper } from '../style';

const LevelStatus = ({ kycIdStatus, level, fetchStatusLoading }) =>
  fetchStatusLoading ? (
    <StatusLoaderWrapper>
      <Skeleton variant="circular" />
      <Skeleton />
    </StatusLoaderWrapper>
  ) : (
    <StatusChip status={kycIdStatus} level={level} />
  );

export default LevelStatus;
