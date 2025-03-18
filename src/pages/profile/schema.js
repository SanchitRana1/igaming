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
      .max(30, t('maxCharactersAllow', { number: 50 }))
      .min(3, t('minCharactersAllow', { number: 3 }))
      .required(t('isRequired', { name: t('firstName') })),
    lastName: yup
      .string()
      .max(30, t('maxCharactersAllow', { number: 50 }))
      .min(3, t('minCharactersAllow', { number: 3 }))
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
      .max(
        new Date(
          new Date().setFullYear(new Date().getFullYear() - 18, new Date().getMonth(), new Date().getDate() + 1)
        ),
        t('minAge')
      ),
    gender: yup.string().required(t('isRequired', { name: t('gender') })),
  });

export const addressSchema = (t) =>
  yup.object().shape({
    address: yup
      .string()
      .max(150, t('maxCharactersAllow', { number: 150 }))
      .required(t('isRequired', { name: t('address') })),
    // state: yup
    // 	.string()
    // 	.max(100, (props) => t('max100Characters', { ...props, maxNumber: 100 }))
    // 	.required(t('isRequired', { name: t('signupCounty') })),
    // city: yup.string().required((props) => t('state', props)),
    zipCode: yup.string().required(t('isRequired', { name: t('zipCode') })),
    // countryCode: yup
    // 	.string()
    // 	.required(t('isRequired', { name: t('signupCounty') })),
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
    phone: yup
      .string()
      .required(t('isRequired', { name: t('phoneNumber') }))
      .matches(/^\d{10}$/, t('invalidPhoneNumber')),
  });
