import * as Yup from 'yup';
import i18n from '../../../translation';

const { t } = i18n;
export const initialValues = {
  email: '',
};

export const userForgetPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .email(t('invalidEmail'))
    .max(100, t('maxCharactersAllow', { number: 100 }))
    .required(
      t('isRequired', {
        name: t('email'),
      })
    ),
});
