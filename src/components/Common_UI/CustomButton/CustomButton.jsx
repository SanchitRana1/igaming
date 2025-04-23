import React from 'react';
import { ButtonWrapper } from './style';

const buttonClassMap = {
  primary: 'primary-btn',
  secondary: 'secondary-btn',
  tertiary: 'tertiary-btn',
  quaternary: 'quaternary-btn',
  textButton: 'text-btn',
  outlineButton: 'outline-btn',
  default: 'default-btn',
};

const CustomButton = ({
  type = 'button',
  buttonType = 'default',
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
  className = '',
}) => {
  const buttonClass = buttonClassMap[buttonType] || buttonClassMap.default;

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
      className={`${className} base-btn ${buttonClass}`}
    >
      {children}
    </ButtonWrapper>
  );
};

export default CustomButton;
