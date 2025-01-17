import React from 'react';
import { Switch } from '@mui/material';
import StyledCustomSwitch from './style';

const CustomSwitch = ({ id, label, required, disabled, className, onChange, checked, error, labelPlacement }) => (
  <StyledCustomSwitch
    control={<Switch id={id} onChange={onChange} checked={checked} />}
    label={label}
    required={required}
    disabled={disabled}
    className={className}
    error={error}
    labelPlacement={labelPlacement}
  />
);

export default CustomSwitch;
