import * as yup from 'yup';
import { validateNumber } from '@utils/formValidation';

export const initialValues = {
  cryptoCurrencyCode: '',
  withdrawalAmount: '',
  actualAmount: '',
  withdrawalAddress: '',
};

export const withdrawValidationSchema = (t) =>
  yup.object().shape({
    cryptoCurrencyCode: yup.string().required(() => t('isRequired', { name: t('cryptoCurrencyCode') })),
    withdrawalAmount: yup
      .string()
      .required(() => t('isRequired', { name: t('withdrawalAmount') }))
      .test('is-number', t('withdrawalShouldBeNumber'), (value) => validateNumber(value)),
    actualAmount: yup.string().required(() => t('isRequired', { name: t('actualAmount') })),
    withdrawalAddress: yup.string().required(() => t('isRequired', { name: t('withdrawalAddress') })),
  });
