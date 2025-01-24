import * as Yup from 'yup';
import i18n from '../../../i18n';

const { t } = i18n;
export const initailValues = {
  userNameOrEmail: '',
  password: '',
};

export const userLoginSchema = Yup.object().shape({
  userNameOrEmail: Yup.string().required(t('emailUserNameRequired')),
  password: Yup.string().required(t('passwordisRequired')),
});
