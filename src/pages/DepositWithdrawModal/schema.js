import * as yup from 'yup';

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
      .number()
      .typeError('Must be a number')
      .positive('Must be greater than 0')
      .required('Amount Required')
      .nullable(),
    actualAmount: yup.string().required(() => t('isRequired', { name: t('actualAmount') })),
    withdrawalAddress: yup.string().required(() => t('isRequired', { name: t('withdrawalAddress') })),
  });

export const depositInitialValues = {
  currencyCode: '',
  amount: '',
};

export const depositValidationSchema = (t, maxRedeemableCoins) =>
  yup.object().shape({
    currencyCode: yup.string().required(() => t('isRequired', { name: t('cryptoCurrencyCode') })),
    amount: yup
      .number()
      .typeError('Must be a number')
      .positive('Must be greater than 0')
      .max(maxRedeemableCoins, `Amount must not exceed ${maxRedeemableCoins}`)
      .required('Amount Required')
      .nullable(),
  });
