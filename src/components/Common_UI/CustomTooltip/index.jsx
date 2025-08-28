import React from 'react';
import { Tooltip, Typography } from '@mui/material';

const CustomTooltip = ({ children, title, placement = 'top', arrow = true, bold }) => {
  console.log();

  return (
    <Tooltip title={bold ? <Typography component="h2">{title}</Typography> : title} placement={placement} arrow={arrow}>
      {children}
    </Tooltip>
  );
};

export default CustomTooltip;
