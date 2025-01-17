import React from 'react';
import { FormHelperText, IconButton, InputAdornment, InputLabel, OutlinedInput, Select, Tooltip } from '@mui/material';
import {
  StyledCustomAutocomplete,
  StyledCustomFormLabel,
  StyledCustomPasswordInput,
  StyledCustomSelect,
  StyledCustomTextField,
  StyledCustomTextFieldButton,
} from './style';
import { EditPencilSquareIcon, EyeHideIcon, EyeShowIcon } from '../../../assets/icons';

// CUSTOM TEXTFIELD START
export const CustomTextField = ({
  elementRef,
  autoFocus,
  id,
  label,
  value,
  onChange,
  onBlur,
  fullWidth,
  size,
  type,
  error,
  helperText,
  required,
  disabled,
  placeholder,
  className,
  name,
  autoComplete,
  defaultValue,
  readOnly,
  multiline,
  rows,
  onKeyDown,
  InputProps,
}) => (
  <StyledCustomTextField
    ref={elementRef}
    autoFocus={autoFocus}
    id={id}
    name={name}
    label={label}
    value={value}
    onChange={onChange}
    onBlur={onBlur}
    variant="outlined"
    fullWidth={fullWidth}
    size={size}
    type={type}
    error={error}
    helperText={helperText}
    required={required}
    disabled={disabled}
    placeholder={placeholder}
    className={className}
    autoComplete={autoComplete}
    defaultValue={defaultValue}
    readOnly={readOnly}
    multiline={multiline}
    rows={rows}
    onKeyDown={onKeyDown}
    InputProps={InputProps}
  />
);

// CUSTOM SELECT START
export const CustomSelect = ({
  id,
  label,
  value,
  onChange,
  variant,
  fullWidth,
  size,
  type,
  error,
  required,
  disabled,
  placeholder,
  inputLabel,
  children,
  name,
  autoComplete,
  onBlur,
  defaultValue,
  readOnly,
  className,
}) => (
  <StyledCustomSelect
    label={label}
    variant={variant}
    fullWidth={fullWidth}
    size={size}
    type={type}
    error={error}
    required={required}
    disabled={disabled}
    placeholder={placeholder}
    onBlur={onBlur}
    autoComplete={autoComplete}
    defaultValue={defaultValue}
    readOnly={readOnly}
    className={className}
  >
    <InputLabel>{inputLabel}</InputLabel>
    <Select onChange={onChange} id={id} value={value} name={name}>
      {children}
    </Select>
  </StyledCustomSelect>
);

// CUSTOM PASSWORD START
export const CustomPasswordInput = ({
  id,
  value,
  onChange,
  fullWidth,
  size,
  error,
  // helperText,
  disabled,
  placeholder,
  showPassword,
  handleClickShowPassword,
  handleMouseDownPassword,
  inputLabel,
  onBlur,
  name,
  className,
  autoComplete,
  tooltipTitle,
  readOnly,
  tooltipPlacement = 'right',
  helperText,
}) => (
  <StyledCustomPasswordInput error={error} fullWidth={fullWidth} variant="outlined" className={className}>
    <InputLabel>{inputLabel}</InputLabel>
    <Tooltip placement={tooltipPlacement} arrow title={tooltipTitle} open={!!error}>
      <OutlinedInput
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        fullWidth={fullWidth}
        size={size}
        // helperText={helperText}
        disabled={disabled}
        placeholder={placeholder}
        type={showPassword ? 'text' : 'password'}
        autoComplete={autoComplete}
        readOnly={readOnly}
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={handleClickShowPassword}
              onMouseDown={handleMouseDownPassword}
              edge="end"
            >
              {showPassword ? <EyeShowIcon /> : <EyeHideIcon />}
            </IconButton>
          </InputAdornment>
        }
      />
    </Tooltip>
    {helperText && <FormHelperText error={error}>{helperText}</FormHelperText>}
  </StyledCustomPasswordInput>
);

// CUSTOM TEXTFIELD EDIT BUTTON START
export const CustomTextFieldButton = ({
  id,
  type,
  value,
  onChange,
  fullWidth,
  size,
  error,
  // helperText,
  disabled,
  placeholder,
  inputLabel,
  onBlur,
  name,
  className,
  autoComplete,
  defaultValue,
  readOnly,
  onClick,
}) => (
  <StyledCustomTextFieldButton error={error} fullWidth={fullWidth} variant="outlined" className={className}>
    <InputLabel>{inputLabel}</InputLabel>
    <OutlinedInput
      id={id}
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      fullWidth={fullWidth}
      size={size}
      // helperText={helperText}
      disabled={disabled}
      placeholder={placeholder}
      autoComplete={autoComplete}
      defaultValue={defaultValue}
      readOnly={readOnly}
      endAdornment={
        <InputAdornment position="end">
          <IconButton disabled={disabled} onClick={onClick}>
            <EditPencilSquareIcon />
          </IconButton>
        </InputAdornment>
      }
    />
  </StyledCustomTextFieldButton>
);

// CUSTOM AUTOCOMPLETE START
export const CustomAutocomplete = ({
  id,
  type,
  value,
  onChange,
  fullWidth,
  size,
  error,
  disabled,
  placeholder,
  // inputLabel,
  onBlur,
  name,
  className,
  autoComplete,
  defaultValue,
  readOnly,
  options,
  autoHighlight,
  getOptionLabel,
  renderOption,
  renderInput,
  isOptionEqualToValue,
}) => (
  <StyledCustomAutocomplete
    error={error}
    fullWidth={fullWidth}
    variant="outlined"
    id={id}
    type={type}
    name={name}
    value={value}
    onChange={onChange}
    onBlur={onBlur}
    size={size}
    disabled={disabled}
    placeholder={placeholder}
    autoComplete={autoComplete}
    defaultValue={defaultValue}
    readOnly={readOnly}
    className={className}
    options={options}
    autoHighlight={autoHighlight}
    getOptionLabel={getOptionLabel}
    renderOption={renderOption}
    renderInput={renderInput}
    isOptionEqualToValue={isOptionEqualToValue}
  />
);

// CUSTOM TEXTFIELD START
export const CustomFormLabel = ({ children }) => <StyledCustomFormLabel>{children}</StyledCustomFormLabel>;
