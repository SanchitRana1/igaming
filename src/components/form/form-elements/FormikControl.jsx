/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import CheckBoxField from './CheckBoxField';
import DatePickerField from './DatePickerField';
import Input from './Input';
import RadioField from './Radio';
import RangeSliderField from './Range';
import SelectField from './Select';
import SwitchField from './Switch';
import TextArea from './TextArea';

const FormikControl = (field, formik) => {
	const { fieldType, name, options } = field;
	const {
		handleChange,
		handleBlur,
		errors,
		touched,
		values,
		setFieldValue,
		setTouched,
	} = formik;
	const value = values[name];
	const error = !!(errors[name] && touched[name]);
	const helperText = errors[name] && touched[name] ? errors[name] : '';
	const otherParams = {
		onChange: handleChange,
		onBlur: handleBlur,
		value,
		error,
		helperText,
	};
	if (fieldType === 'select') {
		otherParams.onChange = (val) => setFieldValue(name, val.value);
		otherParams.onBlur = () => setTouched({ [name]: true });
		otherParams.value = values[name]
			? options?.find((item) => item.value === value)
			: options[0];
	} else if (fieldType === 'date') {
		otherParams.onChange = (val) => setFieldValue(name, val);
	}
	const restParams = { ...field };
	delete restParams.fieldType;
	delete restParams.style;

	switch (fieldType) {
		case 'input':
			return <Input {...restParams} {...otherParams} />;
		case 'textarea':
			return <TextArea {...restParams} {...otherParams} />;
		case 'select':
			return <SelectField {...restParams} {...otherParams} />;
		case 'checkbox':
			return <CheckBoxField {...restParams} {...otherParams} />;
		case 'radio':
			return <RadioField {...restParams} {...otherParams} />;
		case 'switch':
			return <SwitchField {...restParams} {...otherParams} />;
		case 'date':
			return <DatePickerField {...restParams} {...otherParams} />;
		case 'range':
			return <RangeSliderField {...restParams} {...otherParams} />;

		default:
			return null;
	}
};

export default FormikControl;
