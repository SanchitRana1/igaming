/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import PropTypes from 'prop-types';

const DatePickerField = ({
	name,
	label,
	error,
	value,
	placeholder,
	...rest
}) => (
	<>
		{label && <label htmlFor="name">{label}</label>}
		<DatePicker
			id={name}
			selected={value}
			name={name}
			popperPlacement="top-end"
			// customInput={<StyledInput />}
			placeholderText={placeholder || 'Select date'}
			popperModifiers={[
				{
					name: 'offset',
					options: {
						offset: [5, 10],
					},
				},
				{
					name: 'preventOverflow',
					options: {
						rootBoundary: 'viewport',
						tether: false,
						altAxis: true,
					},
				},
			]}
			{...rest}
		/>
	</>
);

DatePickerField.propTypes = {
	label: PropTypes.string.isRequired,
	name: PropTypes.string.isRequired,
	value: PropTypes.bool.isRequired,
	error: PropTypes.string.isRequired,
	placeholder: PropTypes.string.isRequired,
};

export default DatePickerField;
