import { getDateTime } from 'utils/dateFormatter';
import * as Yup from 'yup';

export const wagerLimit = ({ userLimit, t }) =>
	Yup.object().shape({
		dailyBetLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test('Daily Bet Limit', t('amountEqualOrLess'), (value, context) => {
				if (
					new Date(userLimit?.dailyBetExpiry)?.getTime() > new Date()?.getTime()
				) {
					return true;
				}
				if (
					context.parent.weeklyBetLimit &&
					(new Date(userLimit?.weeklyBetExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.weeklyBetLimit !==
							(userLimit?.weeklyBetLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.weeklyBetLimit, 10)
				) {
					return false;
				}

				if (
					context.parent.monthlyBetLimit &&
					(new Date(userLimit?.monthlyBetExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.monthlyBetLimit !==
							(userLimit?.monthlyBetLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.monthlyBetLimit, 10)
				) {
					return false;
				}
				return true;
			})
			.test(
				'expiry',
				`${t('cannotBeIncreased')} ${getDateTime(userLimit?.dailyBetExpiry)}`,
				(value) => {
					if (userLimit?.dailyBetExpiry && value && userLimit?.dailyBetLimit) {
						if (
							parseInt(value, 10) > parseInt(userLimit?.dailyBetLimit, 10) &&
							new Date(userLimit?.dailyBetExpiry) > new Date()
						) {
							return false;
						}
					}
					return true;
				}
			),
		weeklyBetLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test('Weekly Bet Limit', t('amountInBetween'), (value, context) => {
				if (
					context.parent.dailyBetLimit &&
					(new Date(userLimit?.dailyBetExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.dailyBetLimit !==
							(userLimit?.dailyBetLimit || '')) &&
					parseInt(context.parent.dailyBetLimit, 10) > parseInt(value, 10)
				) {
					return false;
				}

				if (
					context.parent.monthlyBetLimit &&
					(new Date(userLimit?.monthlyBetExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.monthlyBetLimit !==
							(userLimit?.monthlyBetLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.monthlyBetLimit, 10)
				) {
					return false;
				}
				return true;
			}),
		monthlyBetLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test(
				'Monthly Bet Limit',
				t('amountEqualOrGreater'),
				(value, context) => {
					if (
						context.parent.dailyBetLimit &&
						(new Date(userLimit?.dailyBetExpiry)?.getTime() >
							new Date()?.getTime() ||
							context.parent.dailyBetLimit !==
								(userLimit?.dailyBetLimit || '')) &&
						parseInt(value, 10) < parseInt(context.parent.dailyBetLimit, 10)
					) {
						return false;
					}

					if (
						context.parent.weeklyBetLimit &&
						(new Date(userLimit?.weeklyBetExpiry)?.getTime() >
							new Date()?.getTime() ||
							context.parent.weeklyBetLimit !==
								(userLimit?.weeklyBetLimit || '')) &&
						parseInt(value, 10) < parseInt(context.parent.weeklyBetLimit, 10)
					) {
						return false;
					}
					return true;
				}
			),
	});

export const lossLimit = ({ userLimit, t }) =>
	Yup.object().shape({
		dailyLossLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test('Daily Loss Limit', t('amountEqualOrLess'), (value, context) => {
				if (
					context.parent.weeklyLossLimit &&
					(new Date(userLimit?.weeklyLossExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.weeklyLossLimit !==
							(userLimit?.weeklyLossLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.weeklyLossLimit, 10)
				) {
					return false;
				}

				if (
					context.parent.monthlyLossLimit &&
					(new Date(userLimit?.monthlyLossExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.monthlyLossLimit !==
							(userLimit?.monthlyLossLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.monthlyLossLimit, 10)
				) {
					return false;
				}
				return true;
			})
			.test(
				'expiry',
				`${t('cannotBeIncreased')} ${getDateTime(userLimit?.dailyLossExpiry)}`,
				(value) => {
					if (
						userLimit?.dailyLossExpiry &&
						value &&
						userLimit?.dailyLossLimit
					) {
						if (
							parseInt(value, 10) > parseInt(userLimit?.dailyLossLimit, 10) &&
							new Date(userLimit?.dailyLossExpiry) > new Date()
						) {
							return false;
						}
					}
					return true;
				}
			),
		weeklyLossLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test('Weekly Loss Limit', t('amountInBetween'), (value, context) => {
				if (
					context.parent.dailyLossLimit &&
					(new Date(userLimit?.dailyLossExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.dailyLossLimit !==
							(userLimit?.dailyLossLimit || '')) &&
					parseInt(context.parent.dailyLossLimit, 10) > parseInt(value, 10)
				) {
					return false;
				}

				if (
					context.parent.monthlyLossLimit &&
					(new Date(userLimit?.monthlyLossExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.monthlyLossLimit !==
							(userLimit?.monthlyLossLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.monthlyLossLimit, 10)
				) {
					return false;
				}
				return true;
			}),
		monthlyLossLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test(
				'Monthly Loss Limit',
				t('amountEqualOrGreater'),
				(value, context) => {
					if (
						context.parent.dailyLossLimit &&
						(new Date(userLimit?.dailyLossExpiry)?.getTime() >
							new Date()?.getTime() ||
							context.parent.dailyLossLimit !==
								(userLimit?.dailyLossLimit || '')) &&
						parseInt(value, 10) < parseInt(context.parent.dailyLossLimit, 10)
					) {
						return false;
					}

					if (
						context.parent.weeklyLossLimit &&
						(new Date(userLimit?.weeklyLossExpiry)?.getTime() >
							new Date()?.getTime() ||
							context.parent.weeklyLossLimit !==
								(userLimit?.weeklyLossLimit || '')) &&
						parseInt(value, 10) < parseInt(context.parent.weeklyLossLimit, 10)
					) {
						return false;
					}
					return true;
				}
			),
	});

export const depositLimit = ({ userLimit, t }) =>
	Yup.object().shape({
		dailyDepositLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test('Daily Deposit Limit', t('amountEqualOrLess'), (value, context) => {
				if (
					context.parent.weeklyDepositLimit &&
					(new Date(userLimit?.weeklyDepositExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.weeklyDepositLimit !==
							(userLimit?.weeklyDepositLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.weeklyDepositLimit, 10)
				) {
					return false;
				}

				if (
					context.parent.monthlyDepositLimit &&
					(new Date(userLimit?.monthlyDepositExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.monthlyDepositLimit !==
							(userLimit?.monthlyDepositLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.monthlyDepositLimit, 10)
				) {
					return false;
				}
				return true;
			})
			.test(
				'expiry',
				`${t('cannotBeIncreased')} ${getDateTime(
					userLimit?.dailyDepositExpiry
				)}`,
				(value) => {
					if (
						userLimit?.dailyDepositExpiry &&
						value &&
						userLimit?.dailyDepositLimit
					) {
						if (
							parseInt(value, 10) >
								parseInt(userLimit?.dailyDepositLimit, 10) &&
							new Date(userLimit?.dailyDepositExpiry) > new Date()
						) {
							return false;
						}
					}
					return true;
				}
			),
		weeklyDepositLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test('Weekly Deposit Limit', t('amountInBetween'), (value, context) => {
				if (
					context.parent.dailyDepositLimit &&
					(new Date(userLimit?.dailyDepositExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.dailyDepositLimit !==
							(userLimit?.dailyDepositLimit || '')) &&
					parseInt(context.parent.dailyDepositLimit, 10) > parseInt(value, 10)
				) {
					return false;
				}

				if (
					context.parent.monthlyDepositLimit &&
					(new Date(userLimit?.monthlyDepositExpiry)?.getTime() >
						new Date()?.getTime() ||
						context.parent.monthlyDepositLimit !==
							(userLimit?.monthlyDepositLimit || '')) &&
					parseInt(value, 10) > parseInt(context.parent.monthlyDepositLimit, 10)
				) {
					return false;
				}
				return true;
			}),
		monthlyDepositLimit: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test(
				'Monthly Deposit Limit',
				t('amountEqualOrGreater'),
				(value, context) => {
					if (
						context.parent.dailyDepositLimit &&
						(new Date(userLimit?.dailyDepositExpiry)?.getTime() >
							new Date()?.getTime() ||
							context.parent.dailyDepositLimit !==
								(userLimit?.dailyDepositLimit || '')) &&
						parseInt(value, 10) < parseInt(context.parent.dailyDepositLimit, 10)
					) {
						return false;
					}

					if (
						context.parent.weeklyDepositLimit &&
						(new Date(userLimit?.weeklyDepositExpiry)?.getTime() >
							new Date()?.getTime() ||
							context.parent.weeklyDepositLimit !==
								(userLimit?.weeklyDepositLimit || '')) &&
						parseInt(value, 10) <
							parseInt(context.parent.weeklyDepositLimit, 10)
					) {
						return false;
					}
					return true;
				}
			),
	});

export const takeABreak = (t) =>
	Yup.object().shape({
		takeABreak: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.required(t('timePeriodRequired')),
	});

export const sessionLimit = (t) =>
	Yup.object().shape({
		timePeriod: Yup.string()
			.matches(/^[0-9]*$/, t('onlyNumbers'))
			.test('Greater than 0', t('amountGTZero'), (e) => {
				if (e && parseInt(e, 10) <= 0) {
					return false;
				}
				return true;
			})
			.test('Less than 24', t('amountLT24'), (e) => {
				if (e && parseInt(e, 10) > 24) {
					return false;
				}
				return true;
			}),
	});

export const selfExclusion = (t) =>
	Yup.object().shape({
		timePeriod: Yup.string().required(t('timePeriodRequired')),
	});
