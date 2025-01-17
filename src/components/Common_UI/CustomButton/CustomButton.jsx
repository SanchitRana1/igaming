import React from 'react';
import './CustomButtonStyle.scss';
import { Button } from "@mui/material/index";

const CustomButton = ({
  type = 'button',
  buttonType,
  className,
  children,
  disabled,
  onClick,
  component,
  disableRipple = false,
}) => {
  switch (buttonType) {
    case 'primary': {
      return (
        <Button
          type={type}
          className={`${className} base-btn primary-btn`}
          disabled={disabled}
          onClick={onClick}
          component={onClick}
          disableRipple={disableRipple}
        >
          {children}
        </Button>
      );
    }
    
    case 'secondary': {
      return (
        <Button
          type={type}
          className={`${className} base-btn secondary-btn`}
          disabled={disabled}
          onClick={onClick}
          component={onClick}
          disableRipple={disableRipple}
        >
          {children}
        </Button>
      );
    }

    case 'tertiary': {
      return (
        <Button
          type={type}
          className={`${className} base-btn tertiary-btn`}
          disabled={disabled}
          onClick={onClick}
          component={onClick}
          disableRipple={disableRipple}
        >
          {children}
        </Button>
      );
    }

    default: {
      return (
        <Button
          type={type}
          className={`${className} base-btn default-btn`}
          disabled={disabled}
          onClick={onClick}
          component={component}
          disableRipple={disableRipple}
        >
          {children}
        </Button>
      );
    }
  }
};

export default CustomButton;
