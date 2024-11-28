/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { Grid, TextField } from '@mui/material';
import PropTypes from 'prop-types';

const Input = ({
	error,
	label,
	defaultValue,
	name,
	value,
	type,
	helperText,
	variant,
	...rest
}) => (
	<Grid container spacing={2}>
		<Grid item xs={12}>
			{label && <label htmlFor={name}>{label}</label>}
			<TextField
				type={type}
				error={error}
				id={name}
				name={name}
				value={value}
				label={label}
				defaultValue={defaultValue}
				helperText={helperText}
				variant={variant}
				fullWidth
				{...rest}
			/>
		</Grid>
	</Grid>
);
Input.defaultProps = {
	type: 'text',
	variant: 'outlined',
};

Input.propTypes = {
	label: PropTypes.string.isRequired,
	defaultChecked: PropTypes.bool.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	helperText: PropTypes.string.isRequired,
	checkBoxLabel: PropTypes.string.isRequired,
	defaultValue: PropTypes.string.isRequired,
	type: PropTypes.string,
	variant: PropTypes.string,
};

export default Input;
