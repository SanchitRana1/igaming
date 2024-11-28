/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { FormControlLabel, Switch, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';

const SwitchField = ({
	disabled,
	defaultValue,
	value,
	name,
	label,
	error,
	switchLabel,
	helperText,
	...rest
}) => (
	<Grid container spacing={2}>
		<Grid item xs={12}>
			{label && <label htmlFor={name}>{label}</label>}
			<FormControlLabel
				control={
					<Switch
						name={name}
						checked={value}
						disabled={disabled}
						defaultChecked={defaultValue}
						{...rest}
					/>
				}
				label={switchLabel}
			/>
			{error && (
				<Typography style={{ color: 'red', fontSize: '0.875rem' }}>
					{helperText}
				</Typography>
			)}
		</Grid>
	</Grid>
);

SwitchField.propTypes = {
	label: PropTypes.string.isRequired,
	defaultChecked: PropTypes.bool.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	helperText: PropTypes.string.isRequired,
	disabled: PropTypes.bool.isRequired,
	defaultValue: PropTypes.string.isRequired,
	switchLabel: PropTypes.string.isRequired,
};

export default SwitchField;
