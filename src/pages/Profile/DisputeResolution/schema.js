/* eslint-disable prefer-template */
import * as Yup from 'yup';

export const disputeSchema = () =>
	Yup.object().shape({
		subject: Yup.string().required('Subject is required'),
		message: Yup.string().required('Message is required'),
	});
export const disputeMessageSchema = () =>
	Yup.object().shape({
		message: Yup.string().required('Message is required'),
	});
