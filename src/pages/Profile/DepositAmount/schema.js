/* eslint-disable prefer-template */
import * as Yup from 'yup';

const MIN_DEPOSIT = 0.001;
const MAX_DEPOSIT = 10000;

export const depositAmountSchema = (t) =>
	Yup.object().shape({
		amount: Yup.number()
			.min(MIN_DEPOSIT, t('amountGreaterZero'))
			.max(MAX_DEPOSIT, t('amountShouldBeLess') + MAX_DEPOSIT)
			.required(t('amountGreaterZero')),
		email: Yup.string()
			.email('Invalid email format')
			.required('Email is required')
			.test(
				'is-valid-domain',
				'Email must end with .com or .io',
				(value) => value && (value.endsWith('.com') || value.endsWith('.io'))
			),
	});
export const depositSkrillSchema = (t) =>
	Yup.object().shape({
		amount: Yup.number()
			.min(MIN_DEPOSIT, t('amountGreaterZero'))
			.max(MAX_DEPOSIT, t('amountShouldBeLess') + MAX_DEPOSIT)
			.required(t('amountGreaterZero')),
	});
