import * as Yup from 'yup';
import i18n from '../../../translation';

const { t } = i18n;
export const initailValues = {
  username: '',
  email: '',
  password: '',
  termsAndCondition: false,
  selectedLanguage: '',
};

export const userSignupSchema = Yup.object().shape({
  username: Yup.string()
    .max(30, t('maxCharactersAllow', { number: 30 }))
    .min(3, t('minCharactersAllow', { number: 3 }))
    .matches(/^[A-Za-z][^\s]*$/, t('userNameAllowed'))
    .required(t('isRequired', { name: t('username') })),
  email: Yup.string()
    .email(t('invalidEmail'))
    .max(100, t('maxCharactersAllow', { number: 100 }))
    .required(
      t('isRequired', {
        name: t('email'),
      })
    ),
  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
      t('invalidPass')
    )
    .min(8, t('minCharactersAllow', { number: 8 }))
    .max(50, t('maxCharactersAllow', { number: 50 }))
    .required(t('isRequired', { name: t('password') })),
  //   termsAndCondition: Yup.array()
  //     .of(Yup.string())
  //     .test('is-checked', 'You must select the checkbox', (value) => value.length > 0)
  //     .required('Checkbox selection is required'),
  //     .oneOf(["on"], 'You must accept the terms and conditions to proceed.')
  //     .required('You must accept the terms and conditions to proceed.'),
});
