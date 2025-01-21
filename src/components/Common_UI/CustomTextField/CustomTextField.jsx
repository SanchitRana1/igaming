import React from 'react';
import './CustomTextFieldStyle.scss';
import { Box, InputAdornment, InputLabel, TextField, Typography } from '@mui/material';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import EyeHideIcon from '../../../assets/icons/Eye-Hide';
import EyeShowIcon from '../../../assets/icons/Eye-Show';

const CustomTextField = ({
  id,
  type,
  inputType,
  placeholder,
  value,
  defaultValue,
  onChange,
  required,
  disabled,
  error,
  helperText,
  rows = '4',
  maxRows = '4',
  multiline,
  inputLabel,
  classCustomInputFieldBox,
  classCustomTextField,
  classInputLabelText,
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  const requireString = '*';

  switch (inputType) {
    case 'textField': {
      return (
        <Box className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && <Typography component="span" className="required-text">{requireString}</Typography>}
            </InputLabel>
          )}
          <TextField
            id={id}
            type={type}
            fullWidth
            variant="outlined"
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            required={required}
            disabled={disabled}
            error={error}
            helperText={helperText}
            rows={rows}
            maxRows={maxRows}
            multiline={multiline}
            className={`custom-text-field ${classCustomTextField}`}
          />
        </Box>
      );
    }

    case 'passwordField': {
      return (
        <Box className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && <Typography component="span" className="required-text">{requireString}</Typography>}
            </InputLabel>
          )}
          <TextField
            id={id}
            type={showPassword ? 'text' : 'password'}
            fullWidth
            variant="outlined"
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            required={required}
            disabled={disabled}
            error={error}
            helperText={helperText}
            rows={rows}
            maxRows={maxRows}
            multiline={multiline}
            className={`custom-text-field ${classCustomTextField}`}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <CustomButtonIcon
                    aria-label={showPassword ? 'hide the password' : 'display the password'}
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                    edge="end"
                  >
                    {showPassword ? <EyeHideIcon /> : <EyeShowIcon />}
                  </CustomButtonIcon>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      );
    }

    default: {
      console.error('Invalid inputType provided:', inputType); // Log error for debugging
      return null; // Return null as a fallback
    }
  }
};

export default CustomTextField;
