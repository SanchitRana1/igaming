import React, { forwardRef } from 'react';
import { IconButtonWrapper } from './style';

const iconButtonClassMap = {
  primary: 'icon-primary-btn',
  secondary: 'icon-secondary-btn',
  tertiary: 'icon-tertiary-btn',
  quaternary: 'icon-quaternary-btn',
  textButton: 'icon-text-btn',
  outlineButton: 'icon-outline-btn',
  default: 'icon-default-btn',
};

const CustomButtonIcon = forwardRef(
  (
    {
      type = 'button',
      buttonType = 'default',
      children,
      disabled,
      onClick,
      loading,
      component,
      disableRipple = false,
      sx,
      className = '',
      ...rest
    },
    ref
  ) => {
    const iconButtonClass = iconButtonClassMap[buttonType] || iconButtonClassMap.default;

    return (
      <IconButtonWrapper
        type={type}
        disabled={disabled}
        onClick={onClick}
        loading={loading}
        component={component}
        disableRipple={disableRipple}
        sx={sx}
        ref={ref}
        className={`${className} icon-base-btn icon-out-btn ${iconButtonClass}`}
        {...rest}
      >
        {children}
      </IconButtonWrapper>
    );
  }
);

export default CustomButtonIcon;
