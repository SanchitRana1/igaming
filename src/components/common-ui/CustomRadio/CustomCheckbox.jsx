import React from 'react';
import { Radio } from '@mui/material';
import StyledCustomRadio from './style';

const CustomRadio = ({ id, label, required, disabled, className, onChange, checked, error, labelPlacement }) => (
  <StyledCustomRadio
    control={<Radio id={id} onChange={onChange} checked={checked} />}
    label={label}
    required={required}
    disabled={disabled}
    className={className}
    error={error}
    labelPlacement={labelPlacement}
  />
);

export default CustomRadio;
