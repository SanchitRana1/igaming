/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import {
	FormControl,
	FormControlLabel,
	FormLabel,
	Radio,
	RadioGroup,
} from '@mui/material';
import PropTypes from 'prop-types';

const RadioField = ({
	label,
	defaultValue,
	name,
	value,
	options,
	error,
	helperText,
	...rest
}) => (
	<FormControl>
		<FormLabel id={name}>{label}</FormLabel>
		<RadioGroup
			row
			aria-labelledby={name}
			name={name}
			value={value}
			defaultValue={defaultValue}
			{...rest}
		>
			{options.map((item) => (
				<FormControlLabel
					key={item.value}
					value={item.value}
					control={<Radio />}
					label={item.label}
				/>
			))}
		</RadioGroup>
		{error && <p className="text-red-500 text-sm ">{helperText}</p>}
	</FormControl>
);

RadioField.propTypes = {
	label: PropTypes.string.isRequired,
	defaultChecked: PropTypes.bool.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	helperText: PropTypes.string.isRequired,
	checkBoxLabel: PropTypes.string.isRequired,
	defaultValue: PropTypes.string.isRequired,
	options: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.string)).isRequired,
};

export default RadioField;
