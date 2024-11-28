/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import Select from 'react-select';
import { Grid } from '@mui/material';
import PropTypes from 'prop-types';

const SelectField = ({
	isDisabled,
	className,
	label,
	isClearable,
	isSearchable,
	name,
	value,
	options,
	defaultValue,
	isLoading,
	error,
	helperText,
	...rest
}) => (
	<Grid container spacing={2}>
		<Grid item xs={12}>
			{label && <label htmlFor={name}>{label}</label>}
			<Select
				id={name}
				className={className}
				classNamePrefix="select"
				defaultValue={defaultValue}
				value={value}
				isDisabled={isDisabled}
				isLoading={isLoading}
				isClearable={isClearable}
				isSearchable={isSearchable}
				name={name}
				options={options}
				{...rest}
			/>
			{error && <p className="text-red-500 text-sm ">{helperText}</p>}
		</Grid>
	</Grid>
);

SelectField.propTypes = {
	label: PropTypes.string.isRequired,
	isDisabled: PropTypes.bool.isRequired,
	isLoading: PropTypes.bool.isRequired,
	isSearchable: PropTypes.bool.isRequired,
	isClearable: PropTypes.bool.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	helperText: PropTypes.string.isRequired,
	className: PropTypes.string.isRequired,
	defaultValue: PropTypes.string.isRequired,
	options: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.string)).isRequired,
};

export default SelectField;
