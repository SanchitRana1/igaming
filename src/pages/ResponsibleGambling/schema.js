import * as yup from 'yup';

export const PasswordSchema = yup.object().shape({
  password: yup.string().required('Password is Required'),
});

export const SelfExclusionSchema = yup.object().shape({
  selfExclusionType: yup.string().required('Self Exclusion type is Required'),
});

const validationSchema = yup.object({
  limitType: yup.string().required('Limit Type is required'),
  limitAmount: yup
    .number()
    .typeError('Limit Amount must be a number')
    .positive('Limit Amount must be positive')
    .required('Limit Amount is required'),
  limitPeriod: yup.string().required('Limit Period is required'),
});

export default validationSchema;
