/* eslint-disable react/jsx-props-no-spreading */
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import { PropTypes } from 'prop-types';

const RowRadioButtons = (props) => {
	const { label, options = [], haslabel = '' } = props;
	return (
		<FormControl>
			{haslabel && (
				<FormLabel id="demo-row-radio-buttons-group-label">{label}</FormLabel>
			)}
			<RadioGroup
				row
				aria-labelledby="demo-row-radio-buttons-group-label"
				name="row-radio-buttons-group"
				{...props}
			>
				{options?.map((item) => (
					<FormControlLabel
						key={`RadioCheckBox${item.value}`}
						value={item.value}
						control={<Radio />}
						label={item.label}
					/>
				))}
			</RadioGroup>
		</FormControl>
	);
};
RowRadioButtons.defaultProps = {
	options: [],
	haslabel: '',
};
RowRadioButtons.propTypes = {
	label: PropTypes.string.isRequired,
	options: PropTypes.objectOf,
	haslabel: PropTypes.string,
};
export default RowRadioButtons;
