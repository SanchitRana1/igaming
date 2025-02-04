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
      .required(() => t('isRequired', { name: t('newPassword') })),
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
  });
