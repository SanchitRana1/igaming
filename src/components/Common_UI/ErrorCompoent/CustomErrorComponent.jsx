import { Typography } from '@mui/material';
import React from 'react';

const CustomErrorComponent = ({ text }) =>
  text && <Typography sx={{ color: 'red', fontSize: '0.875rem' }}>{text}</Typography>;

export default CustomErrorComponent;
