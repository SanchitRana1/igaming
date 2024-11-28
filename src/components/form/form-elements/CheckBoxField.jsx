/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { Checkbox, FormControlLabel, Grid } from '@mui/material';
import PropTypes from 'prop-types';

const CheckBoxField = ({
	label,
	defaultChecked,
	name,
	value,
	error,
	helperText,
	checkBoxLabel,
	...rest
}) => (
	<Grid container spacing={2}>
		<Grid item xs={12}>
			{label && <label htmlFor={name}>{label}</label>}
			<FormControlLabel
				label={checkBoxLabel}
				control={
					<Checkbox
						id={name}
						defaultChecked={defaultChecked}
						checked={value}
						name={name}
						{...rest}
					/>
				}
			/>
			{error && (
				<p style={{ color: 'red', fontSize: '0.875rem' }}>{helperText}</p>
			)}
		</Grid>
	</Grid>
);

CheckBoxField.propTypes = {
	label: PropTypes.string.isRequired,
	defaultChecked: PropTypes.bool.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	helperText: PropTypes.string.isRequired,
	checkBoxLabel: PropTypes.string.isRequired,
};

export default CheckBoxField;
