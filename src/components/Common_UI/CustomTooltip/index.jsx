import React from 'react';
import { Tooltip, Typography } from '@mui/material';

const CustomTooltip = ({
  children,
  title,
  placement = 'top',
  arrow = true,
  enterTouchDelay,
  leaveTouchDelay,
  bold,
}) => {
  console.log();

  return (
    <Tooltip
      title={bold ? <Typography component="h2">{title}</Typography> : title}
      placement={placement}
      arrow={arrow}
      enterTouchDelay={enterTouchDelay || 0}
      leaveTouchDelay={leaveTouchDelay || 5000}
    >
      {children}
    </Tooltip>
  );
};

export default CustomTooltip;
