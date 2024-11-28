/* eslint-disable no-param-reassign */
// import { isValid } from 'date-fns'

import { message } from './constant';

const t = () => {};

export const commonValidation = (expression, values, errors) => {
	switch (expression) {
		case 'email':
			if (!values.email) {
				errors.email = t(message.EMPTY_EMAIL);
			} else if (
				!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
			) {
				errors.email = t(message.INVALID_EMAIL);
			}
			break;
		case 'phone':
			if (values.phone && values.phone.length < 10) {
				errors.phone = t(message.PHONE_LENGTH_REQUIRED);
			}

			if (values.phone && Number.isNaN(Number(values.phone))) {
				errors.phone = t(message.VALID_PHONE);
			}
			break;
		default:
		// code block
	}
};
export const simpleLoginValidation = (values) => {
	const errors = {};
	if (!values.userNameOrEmail) {
		errors.userNameOrEmail = t(message.USER_NAME_REQUIRED);
	}

	if (!values.pwd) {
		errors.pwd = t(message.EMPTY_PASSWORD);
	}
	return errors;
};
export const simpleSignupValidation = (values) => {
	const errors = {};
	commonValidation('email', values, errors);
	if (!values.username) {
		errors.username = t(message.USER_NAME_REQUIRED);
	}
	if (!values.fullName) {
		errors.fullName = t(message.FULL_NAME_REQUIRED);
	}
	if (!values.password) {
		errors.password = t(message.EMPTY_PASSWORD);
	} else if (values.password && values.password.length < 6) {
		errors.password = t(message.PASSWORD_LENGTH);
	}
	if (!values.confirmPassword) {
		errors.confirmPassword = t(message.EMPTY_CONFIRM_PASSWORD);
	} else if (values.confirmPassword !== values.password) {
		errors.confirmPassword = t(message.PASSWORD_NOT_MATCH);
	}
	if (!values.firstName) {
		errors.firstName = t(message.FIRST_NAME_REQUIRED);
	}
	if (!values.lastName) {
		errors.lastName = t(message.LAST_NAME_REQUIRED);
	}
	if (!values.dateOfBirth) {
		errors.dateOfBirth = t(message.DOB_REQUIRED);
	}
	//  else if (!(isValid(new Date(values.dateOfBirth)))) {
	//   errors.dateOfBirth = t(message.VALID_DATE)
	// } else {
	//   const my_dob = new Date(values.dateOfBirth)
	//   const today = new Date()
	//   const max_dob = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())
	//   errors.dateOfBirth = (max_dob.getTime() < my_dob.getTime()) ? t(message.MUST_BE_18) : undefined
	// }
	if (!values.address) {
		errors.address = t(message.ADDRESS_REQUIRED);
	}
	if (!values.city) {
		errors.city = t(message.EMPTY_CITY);
	}
	if (!values.zipCode) {
		errors.zipCode = t(message.ZIP_CODE_REQUIRED);
	}
	if (!values.countryCode) {
		errors.countryCode = t(message.EMPTY_COUNTRY);
	}
	if (!values.currencyCode) {
		errors.currencyCode = t(message.CURRENCY_REQUIRED);
	}
	if (!values.gender) {
		errors.gender = t(message.GENDER_REQUIRED);
	}
	if (!values.newsLetter || values.newsLetter === 'false') {
		errors.newsLetter = t(message.NEWS_CHECK_REQUIRED);
	}
	if (!values.sms) {
		errors.sms = t(message.SMS_REQUIRED);
	}
	if (!values.phone) {
		errors.phone = t(message.PHONE_REQUIRED);
	}
	// if(!values.inputPhoneNo) {
	//     errors.inputPhoneNo = t(message.PHONE_REQUIRED);
	// }

	// if(!values.state) {
	//     errors.state = t(message.EMPTY_STATE);
	// }
	// if(!values.country) {
	//     errors.country = t(message.EMPTY_COUNTRY);
	// }
	// if (!values.zipCode) {
	//     errors.zipCode = t(message.ZIP_CODE_REQUIRED);
	// }
	return errors;
};
export const changePasswordValidation = (values) => {
	const errors = {};
	if (!values.password) {
		errors.password = t(message.EMPTY_PASSWORD);
	} else if (values.password && values.password.length < 6) {
		errors.password = t(message.PASSWORD_LENGTH);
	}

	if (!values.confirmPassword) {
		errors.confirmPassword = t(message.EMPTY_CONFIRM_PASSWORD);
	} else if (values.confirmPassword !== values.password) {
		errors.confirmPassword = t(message.PASSWORD_NOT_MATCH);
	}
	return errors;
};

export const isValidImage = (url) => {
	const img = new Image();
	img.src = url;
	// eslint-disable-next-line no-new
	new Promise((resolve) => {
		img.onerror = () => resolve(false);
		img.onload = () => resolve(true);
	});
};
