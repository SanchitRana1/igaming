import React from 'react';
import { Tooltip } from '@mui/material';

const CustomTooltip = ({ children, title, placement = 'top', arrow = true }) => {
  console.log();

  return (
    <Tooltip title={title} placement={placement} arrow={arrow}>
      {children}
    </Tooltip>
  );
};

export default CustomTooltip;
