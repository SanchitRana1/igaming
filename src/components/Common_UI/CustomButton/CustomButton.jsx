import React from 'react';
import './CustomButtonStyle.scss';
import { Button } from '@mui/material/index';

const CustomButton = ({
  type = 'button',
  buttonType,
  children,
  disabled,
  onClick,
  loading,
  component,
  disableRipple = false,
  startIcon,
  endIcon,
  fullWidth,
  sx,
  className,
}) => {
  switch (buttonType) {
    case 'primary': {
      return (
        <Button
          type={type}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
          startIcon={startIcon}
          endIcon={endIcon}
          fullWidth={fullWidth}
          sx={sx}
          className={`${className} base-btn primary-btn`}
        >
          {children}
        </Button>
      );
    }

    case 'secondary': {
      return (
        <Button
          type={type}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
          startIcon={startIcon}
          endIcon={endIcon}
          fullWidth={fullWidth}
          sx={sx}
          className={`${className} base-btn secondary-btn`}
        >
          {children}
        </Button>
      );
    }

    case 'tertiary': {
      return (
        <Button
          type={type}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
          startIcon={startIcon}
          endIcon={endIcon}
          fullWidth={fullWidth}
          sx={sx}
          className={`${className} base-btn tertiary-btn`}
        >
          {children}
        </Button>
      );
    }

    case 'textButton': {
      return (
        <Button
          type={type}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
          startIcon={startIcon}
          endIcon={endIcon}
          fullWidth={fullWidth}
          sx={sx}
          className={`${className} base-btn text-btn`}
        >
          {children}
        </Button>
      );
    }

    case 'outlineButton': {
      return (
        <Button
          type={type}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
          startIcon={startIcon}
          endIcon={endIcon}
          fullWidth={fullWidth}
          sx={sx}
          className={`${className} base-btn outline-btn`}
        >
          {children}
        </Button>
      );
    }

    default: {
      return (
        <Button
          type={type}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
          startIcon={startIcon}
          endIcon={endIcon}
          fullWidth={fullWidth}
          sx={sx}
          className={`${className} base-btn default-btn`}
        >
          {children}
        </Button>
      );
    }
  }
};

export default CustomButton;
