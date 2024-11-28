import * as yup from 'yup';

export const updateAddressSchema = (t) =>
	yup.object().shape({
		address: yup
			.string()
			.max(100, (props) => t('max100Characters', { ...props, maxNumber: 100 }))
			.matches(/^(?! )[A-Za-z0-9!@#$%^&*()_+|~=`{}\[\]:";'<>?,./-]+(?: [A-Za-z0-9!@#$%^&*()_+|~=`{}\[\]:";'<>?,./-]+)*(?! )$/, (props)=> t('addressValidate', props))
			.required((props) => t('addressRequired', props)),
		city: yup.string()
		.matches(/^[a-zA-Z ]*$/, (props)=> t('lastNameValidation', props))
		.required((props) => t('cityRequired', props)),
		zipCode: yup.string()
		.min(6, (props) => t('minpinCode', { ...props, minNumber: 6 }))
		.matches(/^[a-zA-Z0-9]+$/, (props) => t('validPinCode', props))
		.required(t('postCodeRequired')),
	});

export const privateDataSchema = (t) =>
	yup.object().shape({
		firstName: yup
			.string()
			.label(t('firstName'))
			.min(3, (props) => t('fName3Chars', { ...props, minNumber: 3 }))
			.max(50, (props) => t('max50Characters', { ...props, maxNumber: 50 }))
			.matches(/^[a-zA-Z]*$/, (props)=> t('onlyCharAllowed', props))
			.required((props) => t('firstNameRequired', props)),
		lastName: yup
			.string()
			.label(t('lastName'))
			.min(3, (props) => t('fName3Chars', { ...props, minNumber: 3 }))
			.max(50, (props) => t('max50Characters', { ...props, maxNumber: 50 }))
			.matches(/^[a-zA-Z]*$/, (props)=> t('lastNameValidation', props))
			.required((props) => t('lastNameRequired', props)),
		dateOfBirth: yup
			.date()
			.required((props) => t('dateOfBirthRequired', props))
			.max(
				new Date(new Date().setFullYear(new Date().getFullYear() - 18)),
				t('minAge')
			),
		username: yup
			.string()
			.required((props) => t('userNameRequired', props))
			.min(4, t('signinErrorsUserNameMinLength'))
			.max(20, t('signinErrorsUserNameMaxLength'))
			.matches(/^[a-zA-Z_][a-zA-Z0-9_]*$/, t('signinErrorsUsernamePattern')),
	});

export const changePasswordSchema = (t) =>
	yup.object().shape({
		oldPassword: yup
			.string()
			.matches(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
				t('invalidPass')
			)
			.min(6, (props) =>
				t('mustbeAtleastCharacters', { ...props, minNumber: 6 })
			)
			.max(32, (props) =>
				t('cannotExceedCharacters', { ...props, maxNumber: 32 })
			)
			.required((props) => t('profileErrorsChangePasswordOldRequired', props)),
			newPassword: yup
			.string()
			.matches(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
				t('invalidPass')
			)
			// .oneOf([yup.ref('oldPassword'), null], t('matchPassword'))
			.min(6, (props) =>
				t('mustbeAtleastCharacters', { ...props, minNumber: 6 })
			)
			.max(32, (props) =>
				t('cannotExceedCharacters', { ...props, maxNumber: 32 })
			)
			.required((props) =>
				t('profileErrorsChangePasswordNewRequiredConfirmPass', props)
			),
	});
