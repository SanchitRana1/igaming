import * as yup from 'yup';

export const initialValues = {
  cryptoCurrencyCode: '',
  withdrawalAmount: '',
  actualAmount: '',
  withdrawalAddress: '',
};

export const withdrawValidationSchema = (t) =>
  yup.object().shape({
    cryptoCurrencyCode: yup.string().required(t('Currency is required')),
    networkCode: yup.string().nullable(),
    withdrawalAddress: yup.string().required(() => t('Withdraw Address is required')),

    withdrawalAmount: yup
      .number()
      .typeError(() => t('Withdraw Amount must be a number'))
      .positive(() => t('Withdraw Amount must be greater than 0'))
      .min(0.00000001, () => t('Withdraw Amount must be greater than 0'))
      .required(() => t('Withdraw Amount is required')),
    // actualAmount: yup.string().required(() => t('Withdraw Actual Amount is required')),
  });

export const depositInitialValues = {
  currencyCode: '',
  amount: '',
};

export const depositFiatvalidationSchema = yup.object().shape({
  currency: yup.string().required('Currency is required'),
  method: yup.string().required('Deposit method is required'),
  amount: yup.number().required('Amount is required').min(1, 'Amount must be greater than 0'),
});

export const depositValidationSchema = (t) =>
  yup.object().shape({
    currencyCode: yup.string().required(() => t('isRequired', { name: t('cryptoCurrencyCode') })),
    networkCode: yup.string().nullable(),
    // amount: yup
    //   .number()
    //   .typeError('Must be a number')
    //   .positive('Must be greater than 0')
    //   // .max(maxRedeemableCoins, `Amount must not exceed ${maxRedeemableCoins}`)
    //   .required('Amount Required')
    //   .nullable(),
  });

export const tipValidationSchema = yup.object().shape({
  currency: yup.string().required('Currency is required'),
  username: yup.string().required('Username is required'),
  amount: yup.number().required('Amount is required').min(1, 'Amount must be greater than 0'),
});
