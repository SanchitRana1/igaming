const role = [
	{ label: 'Select type of user', value: '' },
	{ label: 'Admin', value: 'admin' },
	{ label: 'Super Admin', value: 'Super Admin' },
	{ label: 'User', value: 'User' },
];
const genderArr = [
	{ label: 'Male', value: 'Male' },
	{ label: 'Female', value: 'Female' },
	{ label: 'Others', value: 'Others' },
];

export const registerFormFields = [
	{
		fieldType: 'input',
		style: {
			className: 'col-span-3',
		},
		name: 'name',
		label: 'Name',
		placeholder: 'Enter your name',
		// containerStyles : {backgroundColor : 'green'},
		// rowFieldWidthObj: {xs: 6, md: 6, lg:6}  // xs={12} md={6} lg={4}
	},
	{
		fieldType: 'textarea',
		style: {
			className: 'col-span-3',
		},
		name: 'description',
		label: 'Description',
		placeholder: 'Description',
	},
	{
		fieldType: 'select',
		style: {
			className: 'col-span-3',
		},
		name: 'typeofuser',
		label: 'Select Role',
		options: role,
	},
	{
		fieldType: 'radio',
		style: {
			className: 'col-span-3',
		},
		name: 'gender',
		label: 'Select gender',
		options: genderArr,
	},
	{
		fieldType: 'checkbox',
		style: {
			className: 'col-span-3',
		},
		label: 'Accept terms and conditions',
		checkBoxLabel: 'I agree with the terms and conditions',
		name: 'agree',
	},
	{
		fieldType: 'switch',
		style: {
			className: 'col-span-3',
		},
		label: 'Set Theme',
		name: 'theme',
		switchLabel: 'Dark Mode',
	},
	{
		fieldType: 'date',
		style: {
			className: 'col-span-3',
		},
		label: 'Choose dob',
		name: 'dob',
	},

	{
		fieldType: 'range',
		style: {
			className: 'col-span-3',
		},
		label: 'Choose range of age',
		name: 'range',
	},
];
export const leftFields = [
	{
		fieldType: 'input',
		name: 'name',
		label: 'Name',
		placeholder: 'Enter your name',
	},
	{
		fieldType: 'textarea',
		name: 'description',
		label: 'Description',
		placeholder: 'Description',
	},
	{
		fieldType: 'select',
		name: 'typeofuser',
		label: 'Select Role',
		options: role,
	},
	{
		fieldType: 'radio',
		name: 'gender',
		label: 'Select gender',
		options: genderArr,
	},
];
export const rightFields = [
	{
		fieldType: 'checkbox',
		label: 'Accept terms and conditions',
		checkBoxLabel: 'I agree with the terms and conditions',
		name: 'agree',
	},
	{
		fieldType: 'switch',
		label: 'Set Theme',
		name: 'theme',
		switchLabel: 'Dark Mode',
	},
	{
		fieldType: 'date',
		label: 'Choose dob',
		name: 'dob',
	},
	{
		fieldType: 'range',
		label: 'Choose range of age',
		name: 'range',
	},
];
