import * as Yup from 'yup';

export const forgotPasswordSchema = (t, isReset) =>
  Yup.object().shape({
    newPassword: isReset && Yup.string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
        t('invalidPass')
      )
      .max(50, t('max50Characters'))
      .required(t('passwordRequired')),
    confirmPassword: isReset && Yup.string()
      .max(50, t('max50Characters'))
      .oneOf([Yup.ref('newPassword'), null], t('matchPassword'))
      .required(t('confirmPasswordRequired')),
    email: !isReset && Yup.string()
      .matches(/^[a-zA-Z0-9](?!.*\.\.)[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]*[a-zA-Z0-9]@[a-zA-Z0-9-]+\.[a-zA-Z]{2,6}$/, t('invalidEmail'))
      .email(t('invalidEmail'))
      .max(50)
      .required(t('emailRequired'))
  });
