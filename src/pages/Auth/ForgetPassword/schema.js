import * as Yup from 'yup';
import i18n from '@translation';

const { t } = i18n;
export const initialValues = {
  email: '',
};

export const userForgetPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, t('invalidEmail'))
    .max(100, t('maxCharactersAllow', { number: 100 }))
    .required(
      t('isRequired', {
        name: t('email'),
      })
    ),
});
