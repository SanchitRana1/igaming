import * as Yup from 'yup';
import i18n from '../../../translation';

const { t } = i18n;
export const initailValues = {
  userNameOrEmail: '',
  password: '',
};

export const userLoginSchema = Yup.object().shape({
  userNameOrEmail: Yup.string().required(t('isRequired', { name: t('emailUserName') })),
  password: Yup.string().required(t('isRequired', { name: t('password') })),
});
