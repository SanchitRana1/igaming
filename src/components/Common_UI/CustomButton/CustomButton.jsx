import React from 'react';
import { ButtonWrapper } from './style';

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
        <ButtonWrapper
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
        </ButtonWrapper>
      );
    }

    case 'secondary': {
      return (
        <ButtonWrapper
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
        </ButtonWrapper>
      );
    }

    case 'tertiary': {
      return (
        <ButtonWrapper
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
        </ButtonWrapper>
      );
    }

    case 'quaternary': {
      return (
        <ButtonWrapper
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
          className={`${className} base-btn quaternary-btn`}
        >
          {children}
        </ButtonWrapper>
      );
    }

    case 'textButton': {
      return (
        <ButtonWrapper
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
        </ButtonWrapper>
      );
    }

    case 'outlineButton': {
      return (
        <ButtonWrapper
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
        </ButtonWrapper>
      );
    }

    default: {
      return (
        <ButtonWrapper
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
        </ButtonWrapper>
      );
    }
  }
};

export default CustomButton;
