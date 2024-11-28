/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { TextField, Grid } from '@mui/material';
import PropTypes from 'prop-types';

const TextArea = ({
	rows,
	error,
	label,
	defaultValue,
	value,
	helperText,
	name,
	...rest
}) => (
	<Grid container spacing={2}>
		<Grid item xs={12}>
			{label && <label htmlFor={name}>{label}</label>}
			<TextField
				id={name}
				name={name}
				multiline
				rows={rows}
				error={error}
				label={label}
				value={value}
				defaultValue={defaultValue}
				helperText={helperText}
				variant="outlined"
				fullWidth
				{...rest}
			/>
		</Grid>
	</Grid>
);

TextArea.defaultProps = {
	rows: 4,
};

TextArea.propTypes = {
	label: PropTypes.string.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	helperText: PropTypes.string.isRequired,
	defaultValue: PropTypes.string.isRequired,
	rows: PropTypes.number,
};
export default TextArea;
