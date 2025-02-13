import React from 'react';
import { Tooltip } from '@mui/material';

const CustomTooltip = ({ children, title, placement = 'top' }) => (
  <Tooltip placement={placement} title={title}>
    {' '}
    {children}{' '}
  </Tooltip>
);

export default CustomTooltip;
