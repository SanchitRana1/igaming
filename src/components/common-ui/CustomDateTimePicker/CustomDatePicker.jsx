import React from 'react';
import { useTheme } from '@emotion/react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { FormHelperText } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import DatePickerWrapper from './style';

const CustomDatePicker = ({
  label,
  minDate,
  inputFormat,
  onChange,
  maxDate,
  value,
  disableFuture,
  helperText,
  error,
}) => {
  const theme = useTheme();

  return (
    <DatePickerWrapper theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DemoContainer components={[ 'DatePicker' ]}>
          <DatePicker
            label={label}
            minDate={minDate}
            inputFormat={inputFormat}
            disableFuture={disableFuture}
            onChange={onChange}
            maxDate={maxDate}
            value={value}
            format="DD/MM/YYYY"
            views={[ 'year', 'month', 'day' ]}
          />
        </DemoContainer>
      </LocalizationProvider>
      {helperText && <FormHelperText error={error}>{helperText}</FormHelperText>}
    </DatePickerWrapper>
  );
};

export default CustomDatePicker;
