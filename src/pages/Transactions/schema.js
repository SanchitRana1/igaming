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

export const depositInitialValues = {
  currencyCode: '',
  amount: '',
};

export const depositValidationSchema = (t) =>
  yup.object().shape({
    currencyCode: yup.string().required(() => t('isRequired', { name: t('cryptoCurrencyCode') })),
    amount: yup
      .string()
      .required(() => t('isRequired', { name: t('withdrawalAmount') }))
      .test('is-number', t('depositShouldBeNumber'), (value) => validateNumber(value)),
  });
