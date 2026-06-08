import * as yup from 'yup';

export const changePasswordInitialValues = {
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
};

export const personalDetailsInitialValues = (personalDetails) => personalDetails;

export const changePasswordSchema = (t) =>
  yup.object().shape({
    oldPassword: yup
      .string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
        t('invalidPass')
      )
      .min(8, t('minCharactersAllow', { number: 8 }))
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .required(() => t('isRequired', { name: t('oldPassword') })),

    newPassword: yup
      .string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
        t('invalidPass')
      )
      .min(8, t('minCharactersAllow', { number: 8 }))
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .required(() => t('isRequired', { name: t('newPassword') }))
      .notOneOf([yup.ref('oldPassword')], t('newPasswordSameAsOld')),
    confirmPassword: yup
      .string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
        t('invalidPass')
      )
      .oneOf([yup.ref('newPassword'), null], t('matchPassword'))
      .min(8, t('minCharactersAllow', { number: 8 }))
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .required(() => t('isRequired', { name: t('confirmPassword') })),
  });

export const personalDetailsSchema = (t) =>
  yup.object().shape({
    firstName: yup
      .string()
      .trim()
      .matches(/^[A-Za-z\s]+$/, t('onlyLettersAllowed', { name: t('firstName') })) // Only letters & spaces
      .min(3, t('minCharactersAllow', { number: 3 }))
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .required(t('isRequired', { name: t('firstName') })),

    lastName: yup
      .string()
      .trim()
      .matches(/^[A-Za-z\s]+$/, t('onlyLettersAllowed', { name: t('lastName') })) // Only letters & spaces
      .min(3, t('minCharactersAllow', { number: 3 }))
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .required(t('isRequired', { name: t('lastName') })),

    username: yup
      .string()
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .min(3, t('minCharactersAllow', { number: 3 }))
      .matches(/^[A-Za-z][^\s]*$/, t('userNameAllowed'))
      .required(t('isRequired', { name: t('username') })),
    dateOfBirth: yup
      .date()
      .required(t('isRequired', { name: t('dateOfBirth') }))
      .min(new Date('1950-01-01'), t('Date must be after 01/01/1950', { date: '01/01/1950' }))
      .max(
        new Date(
          new Date().setFullYear(new Date().getFullYear() - 18, new Date().getMonth(), new Date().getDate() + 1)
        ),
        t('minAge', { age: 18 })
      ),
    gender: yup.string(),
    // required(t('isRequired', { name: t('gender') })),
  });

export const addressSchema = (t) =>
  yup.object().shape({
    address: yup
      .string()
      .trim()
      .max(150, t('maxCharactersAllow', { number: 150 }))
      .required(t('isRequired', { name: t('address') })),
    // state: yup
    // 	.string()
    // 	.max(100, (props) => t('max100Characters', { ...props, maxNumber: 100 }))
    // 	.required(t('isRequired', { name: t('signupCounty') })),
    city: yup
      .string()
      .max(100, t('maxCharactersAllow', { number: 100 }))
      .matches(/^[A-Za-z\s]+$/, t('onlyLettersAllowed', { name: t('city') }))
      .required(t('isRequired', { name: t('city') })),
    zipCode: yup
      .string()
      .matches(/^[A-Za-z0-9\s-]{3,10}$/, t('invalid Format', { name: t('zipCode') }))
      .required(t('isRequired', { name: t('zipCode') })),
    countryCode: yup.string().required(t('isRequired', { name: t('countryCode') })),
  });

export const emailSchema = (t) =>
  yup.object().shape({
    email: yup
      .string()
      .email(t('invalidEmail'))
      .max(100, t('maxCharactersAllow', { number: 100 }))
      .required(
        t('isRequired', {
          name: t('email'),
        })
      ),
  });

export const phoneNumberSchema = (t) =>
  yup.object().shape({
    // phone: yup
    //   .string()
    //   .required(t('isRequired', { name: t('phoneNumber') }))
    //   .matches(/^\d{10}$/, t('invalidPhoneNumber')),
    phone: yup
      .string()
      .required(t('isRequired', { name: t('phoneNumber') }))
      .matches(/^\+?[0-9\s\-().]{7,20}$/, t('invalidPhoneNumber')),
    countryCode: yup.string().required(t('isRequired', { name: t('countryCode') })),
  });

export const verificationSchema = (t) =>
  yup.object().shape({
    firstName: yup
      .string()
      .trim()
      .matches(/^[A-Za-z\s]+$/, t('onlyLettersAllowed', { name: t('firstName') }))
      .min(3, t('minCharactersAllow', { number: 3 }))
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .required(t('isRequired', { name: t('firstName') })),

    lastName: yup
      .string()
      .trim()
      .matches(/^[A-Za-z\s]+$/, t('onlyLettersAllowed', { name: t('lastName') }))
      .min(3, t('minCharactersAllow', { number: 3 }))
      .max(50, t('maxCharactersAllow', { number: 50 }))
      .required(t('isRequired', { name: t('lastName') })),

    dateOfBirth: yup
      .date()
      .required(t('isRequired', { name: t('dateOfBirth') }))
      .min(new Date('1950-01-01'), t('Date must be after 01/01/1950', { date: '01/01/1950' }))
      .max(
        new Date(
          new Date().setFullYear(new Date().getFullYear() - 18, new Date().getMonth(), new Date().getDate() + 1)
        ),
        t('minAge', { age: 18 })
      ),

    address: yup
      .string()
      .trim()
      .max(150, t('maxCharactersAllow', { number: 150 }))
      .required(t('isRequired', { name: t('address') })),

    city: yup
      .string()
      .max(100, t('maxCharactersAllow', { number: 100 }))
      .matches(/^[A-Za-z\s]+$/, t('onlyLettersAllowed', { name: t('city') }))
      .required(t('isRequired', { name: t('city') })),

    zipCode: yup
      .string()
      .matches(/^[A-Za-z0-9\s-]{3,10}$/, t('invalid Format', { name: t('zipCode') }))
      .required(t('isRequired', { name: t('zipCode') })),

    countryCode: yup.string().required(t('isRequired', { name: t('countryCode') })),

    phone: yup
      .string()
      .required(t('isRequired', { name: t('phoneNumber') }))
      .matches(/^\+?[0-9\s\-().]{7,20}$/, t('invalidPhoneNumber')),
  });
