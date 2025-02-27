import * as yup from 'yup';
import i18n from '@translation';

const { t } = i18n;
export const initialValues = {
  email: '',
};

export const resetForgetPasswordInitialValues = {
  password: '',
  confirmPassword: '',
};

export const userForgetPasswordSchema = yup.object().shape({
  email: yup
    .string()
    .matches(/^[a-z][a-z0-9._%+-]*@[a-z0-9.-]+\.[a-z]{2,4}$/, 'Please enter a valid email address')
    .max(100, t('maxCharactersAllow', { number: 100 }))
    .required(
      t('isRequired', {
        name: t('email'),
      })
    ),
});

export const resetForgetPasswordSchema = yup.object().shape({
  password: yup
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
    .oneOf([yup.ref('password'), null], t('matchPassword'))
    .min(8, t('minCharactersAllow', { number: 8 }))
    .max(50, t('maxCharactersAllow', { number: 50 }))
    .required(() => t('isRequired', { name: t('confirmPassword') })),
});
