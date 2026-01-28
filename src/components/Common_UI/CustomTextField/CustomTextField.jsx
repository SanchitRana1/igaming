import React from 'react';
import {
  Autocomplete,
  Checkbox,
  FormControlLabel,
  FormGroup,
  InputAdornment,
  InputLabel,
  MenuItem,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import EyeHideIcon from '../../../assets/icons/Eye-Hide';
import EyeShowIcon from '../../../assets/icons/Eye-Show';
import ErrorComponent from '../ErrorComponent/ErrorComponent';
import InputFieldBoxWrapper from './style';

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
  readOnly,
  error,
  helperText,
  // rows,
  minRows = 1,
  maxRows = 4,
  multiline,
  options = [],
  name,
  onBlur,
  InputProps,
  inputValue,
  onInputChange,
  filterOptions,
  selectOnFocus,
  clearOnBlur,
  groupBy,
  getOptionLabel,
  open,
  onOpen,
  onClose,
  multiple,
  disableCloseOnSelect,
  limitTags,
  renderOption,
  inputLabel,
  inputSubLabel,
  checkboxLabel,
  defaultChecked,
  checkboxIcon,
  checkboxCheckedIcon,
  switchLabel,
  switchChecked,
  labelPlacement,
  onKeyDown,
  // dateField
  disablePast,
  disableFuture,
  views,
  maxDate,
  minDate,
  classCustomInputFieldBox,
  classCustomTextField,
  classCustomDateField,
  classCustomSelectField,
  classCustomCheckboxField,
  classCustomCheckboxInput,
  classInputLabelText,
  classCustomSwitchField,
  classCustomSwitchInput,
  noMargin,
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  // utils/inputValidation.js
  const handleDecimalKeyDown = (e, currentValue) => {
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete', 'Home', 'End', '.'];

    const isNumber = /^[0-9]$/.test(e.key);
    const isAllowed = isNumber || allowedKeys.includes(e.key);

    if (!isAllowed) e.preventDefault();

    // prevent multiple decimals
    if (e.key === '.' && currentValue?.toString().includes('.')) {
      e.preventDefault();
    }
  };

  const requireString = '*';

  switch (inputType) {
    case 'textField': {
      return (
        <InputFieldBoxWrapper className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  {requireString}
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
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
            // required={required}
            disabled={disabled}
            readOnly={readOnly}
            error={error}
            helperText={helperText}
            // rows={rows}
            minRows={minRows}
            maxRows={maxRows}
            multiline={multiline}
            name={name}
            onBlur={onBlur}
            onKeyDown={onKeyDown}
            InputProps={InputProps}
            className={`custom-text-field ${classCustomTextField}`}
          />
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    case 'passwordField': {
      return (
        <InputFieldBoxWrapper className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  {requireString}
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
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
            // required={required}
            disabled={disabled}
            readOnly={readOnly}
            error={error}
            helperText={helperText}
            // rows={rows}
            minRows={minRows}
            maxRows={maxRows}
            multiline={multiline}
            name={name}
            onBlur={onBlur}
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
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    case 'dateField': {
      return (
        <InputFieldBoxWrapper className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  {requireString}
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
            </InputLabel>
          )}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={['DatePicker']}>
              <DatePicker
                id={id}
                fullWidth
                variant="outlined"
                placeholder={placeholder}
                value={value}
                defaultValue={defaultValue}
                onChange={onChange}
                // required={required}
                disabled={disabled}
                readOnly={readOnly}
                disablePast={disablePast}
                disableFuture={disableFuture}
                views={views}
                maxDate={maxDate}
                minDate={minDate}
                error={error}
                helperText={helperText}
                // rows={rows}
                minRows={minRows}
                maxRows={maxRows}
                multiline={multiline}
                className={`custom-text-field custom-date-field ${classCustomTextField}  ${classCustomDateField}`}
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
            </DemoContainer>
          </LocalizationProvider>
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    case 'numberField': {
      return (
        <InputFieldBoxWrapper className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  *
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
            </InputLabel>
          )}
          <TextField
            id={id}
            type="text"
            fullWidth
            variant="outlined"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onKeyDown={(e) => handleDecimalKeyDown(e, value)}
            disabled={disabled}
            readOnly={readOnly}
            error={error}
            helperText={helperText}
            name={name}
            onBlur={onBlur}
            inputMode="decimal"
            InputProps={InputProps}
            className={`custom-text-field ${classCustomTextField}`}
          />
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    case 'selectField': {
      return (
        <InputFieldBoxWrapper className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  {requireString}
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
            </InputLabel>
          )}
          <TextField
            id={id}
            select
            fullWidth
            variant="outlined"
            value={value || ''}
            defaultValue={defaultValue}
            onChange={onChange}
            // required={required}
            disabled={disabled}
            readOnly={readOnly}
            error={error}
            helperText={helperText}
            name={name}
            onBlur={onBlur}
            InputProps={InputProps}
            className={`custom-text-field custom-select-field ${classCustomTextField} ${classCustomSelectField}`}
            SelectProps={{
              displayEmpty: true,
              MenuProps: {
                PaperProps: {
                  style: {
                    maxHeight: 360, // Set max height for dropdown
                    overflowY: 'auto', // Enable scrolling
                  },
                },
                getContentAnchorEl: null, // Ensures dropdown opens below the field
                anchorOrigin: {
                  vertical: 'bottom',
                  horizontal: 'left',
                },
                transformOrigin: {
                  vertical: 'top',
                  horizontal: 'left',
                },
              },
            }}
          >
            {placeholder && (
              <MenuItem value="" disabled>
                {placeholder}
              </MenuItem>
            )}
            {options.length > 0 ? (
              options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>No options available</MenuItem>
            )}
          </TextField>
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    case 'autocompleteField': {
      return (
        <InputFieldBoxWrapper className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  {requireString}
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
            </InputLabel>
          )}
          <Autocomplete
            id={id}
            value={value}
            defaultValue={defaultValue}
            inputValue={inputValue}
            options={options}
            onInputChange={onInputChange}
            filterOptions={filterOptions}
            selectOnFocus={selectOnFocus}
            clearOnBlur={clearOnBlur}
            groupBy={groupBy}
            getOptionLabel={getOptionLabel}
            open={open}
            onOpen={onOpen}
            onClose={onClose}
            multiple={multiple}
            disableCloseOnSelect={disableCloseOnSelect}
            limitTags={limitTags}
            disablePortal
            renderOption={renderOption}
            renderInput={(params) => (
              <TextField
                type={type}
                fullWidth
                variant="outlined"
                placeholder={placeholder}
                onChange={onChange}
                // required={required}
                disabled={disabled}
                readOnly={readOnly}
                error={error}
                helperText={helperText}
                // rows={rows}
                minRows={minRows}
                maxRows={maxRows}
                multiline={multiline}
                name={name}
                onBlur={onBlur}
                InputProps={InputProps}
                className={`custom-text-field ${classCustomTextField}`}
                {...params}
              />
            )}
          />
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    case 'checkboxField': {
      return (
        <InputFieldBoxWrapper className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  {requireString}
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
            </InputLabel>
          )}
          <FormGroup>
            <FormControlLabel
              disabled={disabled}
              readOnly={readOnly}
              icon={checkboxIcon}
              checkedIcon={checkboxCheckedIcon}
              labelPlacement={labelPlacement}
              control={
                <Checkbox
                  defaultChecked={defaultChecked}
                  checked={value}
                  onChange={onChange}
                  className={`custom-checkbox-input ${classCustomCheckboxInput}`}
                />
              }
              label={checkboxLabel}
              error={error}
              helperText={helperText}
              name={name}
              onBlur={onBlur}
              className={`custom-checkbox-field ${classCustomCheckboxField}`}
            />
          </FormGroup>
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    case 'switchField': {
      return (
        <InputFieldBoxWrapper noMargin={noMargin} className={`custom-input-field-box ${classCustomInputFieldBox}`}>
          {inputLabel && (
            <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
              {inputLabel}
              {required && (
                <Typography component="span" className="required-text">
                  {requireString}
                </Typography>
              )}
              {inputSubLabel && (
                <Typography component="span" className="input-sub-label-text">
                  {inputSubLabel}
                </Typography>
              )}
            </InputLabel>
          )}
          <FormControlLabel
            control={
              <Switch
                defaultChecked={defaultChecked}
                value={value}
                name={name}
                checked={switchChecked}
                onChange={onChange}
                className={`custom-switch-input ${classCustomSwitchInput}`}
              />
            }
            label={switchLabel}
            required={required}
            disabled={disabled}
            labelPlacement={labelPlacement}
            className={`custom-switch-field ${classCustomSwitchField}`}
          />
          {name && <ErrorComponent name={name} />}
        </InputFieldBoxWrapper>
      );
    }

    default: {
      // console.error('Invalid inputType provided:', inputType); // Log error for debugging
      return null; // Return null as a fallback
    }
  }
};

export default CustomTextField;
