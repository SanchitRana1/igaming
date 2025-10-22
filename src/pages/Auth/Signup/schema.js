import * as Yup from 'yup';
import i18n from '@translation';

const { t } = i18n;
export const initialValues = {
  username: '',
  email: '',
  password: '',
  termsAndCondition: false,
  selectedLanguage: '',
  referralCode: '',
};

export const userSignupSchema = Yup.object().shape({
  username: Yup.string()
    .max(50, t('maxCharactersAllow', { number: 50 }))
    .min(3, t('minCharactersAllow', { number: 3 }))
    .matches(/^[a-zA-Z][a-zA-Z0-9]*$/, t('userNameAllowed'))
    .required(t('isRequired', { name: t('username') })),
  email: Yup.string()
    .matches(/^[a-zA-Z][a-z0-9._%+-]*@[a-z0-9.-]+\.[a-z]{2,4}$/, t('invalidEmail'))
    .max(100, t('maxCharactersAllow', { number: 100 }))
    .required(t('isRequired', { name: t('email') })),
  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
      t('invalidPass')
    )
    .min(8, t('minCharactersAllow', { number: 8 }))
    .max(50, t('maxCharactersAllow', { number: 50 }))
    .required(t('isRequired', { name: t('password') })),
  termsAndCondition: Yup.boolean()
    .oneOf([true], t('youMustAcceptTermsConditions'))
    .required(t('youMustAcceptTermsConditions')),
});

export const waitlistSignupSchema = Yup.object().shape({
  username: Yup.string()
    .max(50)
    .min(3)
    .matches(/^[a-zA-Z][a-zA-Z0-9]*$/, 'Invalid username')
    .required('Username is required'),

  email: Yup.string()
    .matches(/^[a-zA-Z][a-z0-9._%+-]*@[a-z0-9.-]+\.[a-z]{2,4}$/, 'Invalid email address')
    .max(100)
    .required('Email is required'),

  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
    .min(8)
    .max(50)
    .required('Password is required'),
});
