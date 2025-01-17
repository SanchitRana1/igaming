import React from 'react';
import { Typography } from '@mui/material';
import {
  StyledMainButton,
  StyledMainDarkButton,
  StyledPrimaryButton,
  StyledSecondaryButton,
  StyledSkewMainButton,
  StyledSkewMainDarkButton,
} from './style';

// MAIN BUTTON START
const CustomMainButton = ({
  type,
  variant,
  color,
  size,
  children,
  disabled,
  fullWidth,
  onClick,
  startIcon,
  endIcon,
  id,
  className,
}) => (
  <StyledMainButton
    id={id}
    type={type}
    disabled={disabled}
    fullWidth={fullWidth}
    variant={variant}
    onClick={onClick}
    size={size}
    color={color}
    startIcon={startIcon}
    endIcon={endIcon}
    className={className}
  >
    {children}
  </StyledMainButton>
);

// MAIN DARK BUTTON START
const CustomMainDarkButton = ({
  type,
  variant,
  color,
  size,
  children,
  disabled,
  fullWidth,
  onClick,
  startIcon,
  endIcon,
  id,
  className,
}) => (
  <StyledMainDarkButton
    id={id}
    type={type}
    disabled={disabled}
    fullWidth={fullWidth}
    variant={variant}
    onClick={onClick}
    size={size}
    color={color}
    startIcon={startIcon}
    endIcon={endIcon}
    className={className}
  >
    {children}
  </StyledMainDarkButton>
);

// SKEW MAIN BUTTON START
const CustomSkewMainButton = ({
  type,
  variant,
  color,
  size,
  children,
  disabled,
  fullWidth,
  onClick,
  startIcon,
  endIcon,
  id,
  className,
  component,
  to,
}) => (
  <StyledSkewMainButton
    id={id}
    type={type}
    disabled={disabled}
    fullWidth={fullWidth}
    variant={variant}
    onClick={onClick}
    size={size}
    color={color}
    startIcon={startIcon}
    endIcon={endIcon}
    className={className}
    component={component}
    to={to}
  >
    <Typography>{children}</Typography>
  </StyledSkewMainButton>
);

// SKEW MAIN DARK BUTTON START
const CustomSkewMainDarkButton = ({
  type,
  variant,
  color,
  size,
  children,
  disabled,
  fullWidth,
  onClick,
  startIcon,
  endIcon,
  id,
  className,
}) => (
  <StyledSkewMainDarkButton
    id={id}
    type={type}
    disabled={disabled}
    fullWidth={fullWidth}
    variant={variant}
    onClick={onClick}
    size={size}
    color={color}
    startIcon={startIcon}
    endIcon={endIcon}
    className={className}
  >
    <Typography>{children}</Typography>
  </StyledSkewMainDarkButton>
);

// PRIMARY BUTTON START
const CustomPrimaryButton = ({
  type,
  variant,
  color,
  size,
  children,
  disabled,
  fullWidth,
  onClick,
  startIcon,
  endIcon,
  id,
  className,
}) => (
  <StyledPrimaryButton
    id={id}
    type={type}
    disabled={disabled}
    fullWidth={fullWidth}
    variant={variant}
    onClick={onClick}
    size={size}
    color={color}
    startIcon={startIcon}
    endIcon={endIcon}
    className={className}
  >
    {children}
  </StyledPrimaryButton>
);

// SECONDARY BUTTON START
const CustomSecondaryButton = ({
  type,
  variant,
  color,
  size,
  children,
  disabled,
  fullWidth,
  onClick,
  startIcon,
  endIcon,
  id,
  className,
}) => (
  <StyledSecondaryButton
    id={id}
    type={type}
    disabled={disabled}
    fullWidth={fullWidth}
    variant={variant}
    onClick={onClick}
    size={size}
    color={color}
    startIcon={startIcon}
    endIcon={endIcon}
    className={className}
  >
    {children}
  </StyledSecondaryButton>
);

export {
  CustomMainButton,
  CustomMainDarkButton,
  CustomSkewMainButton,
  CustomSkewMainDarkButton,
  CustomPrimaryButton,
  CustomSecondaryButton,
};
