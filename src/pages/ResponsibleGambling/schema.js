import * as yup from 'yup';
import i18n from '../../translation';

const { t } = i18n;

export const PasswordSchema = yup.object().shape({
  password: yup.string().required(t('passwordIsRequired')),
});

export const SelfExclusionSchema = yup.object().shape({
  selfExclusionType: yup.string().required(t('selfExclusionTypeIsRequired')),
});

const validationSchema = yup.object({
  limitType: yup.string().required(t('limitTypeIsRequired')),
  limitAmount: yup
    .number()
    .typeError(t('limitAmountMustBeNumber'))
    .positive(t('limitAmountMustBePositive'))
    .required(t('limitAmountIsRequired')),
  limitPeriod: yup.string().required(t('limitPeriodIsRequired')),
});

export default validationSchema;
