import React from 'react';
import { Chip } from '@mui/material';

import { CheckIcon, TimerIcon, CrossCircleIcon } from '../../../../assets/icons';
import { KYC_STATUS } from '../../../../constants';

const StatusChip = ({ status = null, level = false }) => {
  if (level && status === 'not started') {
    return <Chip icon={<CheckIcon />} label="Completed" className="status-chip status-completed" />;
  }
  switch (status) {
    case KYC_STATUS.VERIFIED:
      return <Chip icon={<CheckIcon />} label="Completed" className="status-chip status-completed" />;
    case KYC_STATUS.PENDING:
      return <Chip icon={<TimerIcon />} label="Pending" className="status-chip status-progress" />;
    case KYC_STATUS.REJECTED:
    case KYC_STATUS.DECLINED:
      return <Chip icon={<CrossCircleIcon />} label="Rejected" className="status-chip status-not-started" />;
    case KYC_STATUS.NOT_STARTED:
    default:
      return <Chip icon={<CrossCircleIcon />} label="Not Completed" className="status-chip status-not-started" />;
  }
};

export default StatusChip;
