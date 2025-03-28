import * as yup from 'yup';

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
