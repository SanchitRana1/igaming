import React from 'react';
import PropTypes from 'prop-types';
import { Slider } from '@mui/material';
import SliderWrapper from './style';

const CustomRangeSlider = ({
  value,
  defaultValue,
  getAriaValueText,
  valueLabelDisplay,
  step,
  min,
  max,
  onChange,
  disabled,
  shiftStep,
  showStepsNumbers = false, // new prop
}) => {
  // Generate marks automatically if showStepsNumbers is true
  const generatedMarks = showStepsNumbers
    ? Array.from({ length: Math.floor((max - min) / step) + 1 }, (_, index) => {
        const val = min + index * step;
        return { value: val, label: val.toString() };
      })
    : false;

  return (
    <SliderWrapper className="range-slider-wrapper">
      <Slider
        value={value}
        defaultValue={defaultValue}
        getAriaValueText={getAriaValueText}
        valueLabelDisplay={valueLabelDisplay}
        step={step}
        marks={showStepsNumbers ? generatedMarks : false}
        min={min}
        max={max}
        onChange={onChange}
        disabled={disabled}
        {...(shiftStep && { shiftStep })}
      />
    </SliderWrapper>
  );
};

CustomRangeSlider.propTypes = {
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.array]),
  defaultValue: PropTypes.oneOfType([PropTypes.number, PropTypes.array]),
  getAriaValueText: PropTypes.func,
  valueLabelDisplay: PropTypes.oneOf(['on', 'auto', 'off']),
  shiftStep: PropTypes.number,
  step: PropTypes.number,
  min: PropTypes.number,
  max: PropTypes.number,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  showStepsNumbers: PropTypes.bool,
};

CustomRangeSlider.defaultProps = {
  value: undefined,
  defaultValue: undefined,
  getAriaValueText: undefined,
  valueLabelDisplay: 'auto',
  shiftStep: undefined,
  step: 1,
  min: 0,
  max: 100,
  onChange: undefined,
  disabled: false,
  showStepsNumbers: false,
};

export default CustomRangeSlider;
