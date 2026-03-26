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

export const depositFiatvalidationSchema = (t) =>
  yup.object().shape({
    currency: yup.string().required(t('currencyIsRequired')),
    method: yup.string().required(t('depositMethodIsRequired')),
    amount: yup.number().required(t('amountIsRequired')).min(1, t('amountMustBeGreaterThan0')),
  });

export const withdrawFiatValidationSchema = (t) =>
  yup.object().shape({
    currency: yup.string().required(t('currencyIsRequired')),
    method: yup.string().required(t('depositMethodIsRequired')),
    amount: yup.number().required(t('amountIsRequired')).min(1, t('amountMustBeGreaterThan0')),
    cardPan: yup.string().required(t('cardNumberIsRequired')),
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

export const tipValidationSchema = (t) =>
  yup.object().shape({
    currency: yup.string().required(t('currencyIsRequired')),
    username: yup.string().required(t('usernameIsRequired')),
    amount: yup.number().required(t('amountIsRequired')).min(1, t('amountMustBeGreaterThan0')),
  });
