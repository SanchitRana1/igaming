/* eslint-disable react/jsx-props-no-spreading */

import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { PropTypes } from 'prop-types';

const DatePickerInput = ({
	selected,
	startDate,
	endDate,
	selectsStart,
	selectsEnd,
	handleDateChange,
	maxDate,
	minDate,
	dateFormat,
}) => (
	<DatePicker
		dateFormat={dateFormat}
		selected={selected}
		onChange={handleDateChange}
		startDate={startDate}
		selectsStart={selectsStart}
		selectsEnd={selectsEnd}
		endDate={endDate}
		maxDate={maxDate}
		minDate={minDate}
	/>
);

export default DatePickerInput;

DatePickerInput.defaultProps = {
	selected: null,
	startDate: null,
	endDate: null,
	selectsStart: null,
	selectsEnd: null,
	maxDate: null,
	minDate: null,
	dateFormat: 'dd/MM/yyyy',
};

DatePickerInput.propTypes = {
	startDate: PropTypes.string,
	endDate: PropTypes.string,
	selected: PropTypes.string,
	selectsEnd: PropTypes.string,
	selectsStart: PropTypes.string,
	maxDate: PropTypes.string,
	minDate: PropTypes.string,
	handleDateChange: PropTypes.func.isRequired,
	dateFormat: PropTypes.string,
};
