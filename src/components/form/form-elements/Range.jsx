/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { Slider, Typography, Grid } from '@mui/material';
import PropTypes from 'prop-types';

const RangeSliderField = ({
	name,
	label,
	error,
	value,
	helperText,
	min,
	max,
	step,
	...rest
}) => (
	<Grid container spacing={2}>
		<Grid item xs={12}>
			{label && <label htmlFor={name}>{label}</label>}
			<Slider
				id={name}
				name={name}
				value={value}
				min={min}
				step={step}
				max={max}
				valueLabelDisplay="auto"
				aria-labelledby="non-linear-slider"
				{...rest}
			/>
			{error && (
				<Typography style={{ color: 'red', fontSize: '0.875rem' }}>
					{helperText}
				</Typography>
			)}
		</Grid>
	</Grid>
);

RangeSliderField.propTypes = {
	label: PropTypes.string.isRequired,
	defaultChecked: PropTypes.bool.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	helperText: PropTypes.string.isRequired,
	checkBoxLabel: PropTypes.string.isRequired,
	min: PropTypes.number.isRequired,
	max: PropTypes.number.isRequired,
	step: PropTypes.string.isRequired,
};

export default RangeSliderField;
