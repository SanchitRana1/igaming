/* eslint-disable prefer-template */
import * as Yup from 'yup';

export const depositSchema = () =>
  Yup.object().shape({
    amount: Yup.number()
      .typeError('Please enter a valid number')
      .required("Amount required & only accept numbers")
      .min(
        5,
        'Amount below min limit!',
      ).max(
        3000,
        'You have reached your transaction limit'
      )
    // .matches(/^(?:[1-9]\d+|\d{2,})$/,
    //   'Enter a valid deposit integer amount')
  });
