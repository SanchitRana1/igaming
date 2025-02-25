import React from 'react';
import { IconButtonWrapper } from './style';

const CustomButtonIcon = ({
  type = 'button',
  buttonType,
  className,
  children,
  disabled,
  onClick,
  loading,
  component,
  disableRipple = false,
}) => {
  switch (buttonType) {
    case 'primary': {
      return (
        <IconButtonWrapper
          type={type}
          className={`${className} icon-base-btn icon-primary-btn`}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
        >
          {children}
        </IconButtonWrapper>
      );
    }

    case 'secondary': {
      return (
        <IconButtonWrapper
          type={type}
          className={`${className} icon-base-btn icon-secondary-btn`}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
        >
          {children}
        </IconButtonWrapper>
      );
    }

    case 'tertiary': {
      return (
        <IconButtonWrapper
          type={type}
          className={`${className} icon-base-btn icon-tertiary-btn`}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
        >
          {children}
        </IconButtonWrapper>
      );
    }

    case 'quaternary': {
      return (
        <IconButtonWrapper
          type={type}
          className={`${className} icon-base-btn icon-quaternary-btn`}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
        >
          {children}
        </IconButtonWrapper>
      );
    }

    case 'outlineButton': {
      return (
        <IconButtonWrapper
          type={type}
          className={`${className} icon-base-btn icon-tertiary-btn`}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
        >
          {children}
        </IconButtonWrapper>
      );
    }

    default: {
      return (
        <IconButtonWrapper
          type={type}
          className={`${className} icon-base-btn icon-default-btn`}
          disabled={disabled}
          onClick={onClick}
          loading={loading}
          component={component}
          disableRipple={disableRipple}
        >
          {children}
        </IconButtonWrapper>
      );
    }
  }
};

export default CustomButtonIcon;
