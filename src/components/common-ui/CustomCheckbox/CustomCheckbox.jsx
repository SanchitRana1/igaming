import React from 'react';
import { Checkbox } from '@mui/material';
import StyledCustomCheckbox from './style';

const CustomCheckbox = ({ id, label, required, disabled, className, onChange, checked, error, labelPlacement }) => (
  <StyledCustomCheckbox
    control={<Checkbox id={id} onChange={onChange} checked={checked} />}
    label={label}
    required={required}
    disabled={disabled}
    className={className}
    error={error}
    labelPlacement={labelPlacement}
  />
);

export default CustomCheckbox;
