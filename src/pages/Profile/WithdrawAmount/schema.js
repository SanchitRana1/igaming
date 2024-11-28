/* eslint-disable prefer-template */
import * as Yup from 'yup';

const MIN_DEPOSIT = 10;
const MAX_DEPOSIT = 10000;

// Custom validation method for Litecoin addresses

export const withdrawAmountSkrillSchema = (t) =>
  Yup.object().shape({
    amount: Yup.number()
      .min(MIN_DEPOSIT, t('amountGreaterZero'))
      .max(MAX_DEPOSIT, t('amountShouldBeLess') + MAX_DEPOSIT)
      .required(t('amountGreaterZero')),
  });

export const withdrawAmountSchema = () =>
  Yup.object().shape({
    amount: Yup.number()
      .min(
        5,
        'Amount below min limit!',
      ).max(
        3000,
        'You have reached your transaction limit'
      ).
      typeError('please enter valid number')
      .required("Amount required & only accept numbers"),
    // matches(/^(?:[1-9]\d+|\d{2,})$/,
    //   'Enter a valid deposit integer amount')
    // email: Yup.string()
    // 	.email('Invalid email format')
    // 	.required('Email is required')
    // 	.test(
    // 		'is-valid-domain',
    // 		'Email must end with .com or .io',
    // 		(value) => value && (value.endsWith('.com') || value.endsWith('.io'))
    // 	),
  });

export const withdrawSchema = (t) =>
  Yup.object().shape({
    address: Yup.string().required('address is required'),
    amount: Yup.number()
      .min(MIN_DEPOSIT, t('amountGreaterZero'))
      .max(MAX_DEPOSIT, t('amountShouldBeLess') + MAX_DEPOSIT)
      .required(t('amountGreaterZero')),
    // currencyCode: Yup.object().shape({
    // 	value: Yup.string().required('Currency code is required'),
    // 	label: Yup.string().required('Currency label is required'),
    // }),
  });
