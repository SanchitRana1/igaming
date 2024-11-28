/* eslint-disable no-shadow */
import { useFormik } from 'formik';
import React, { useMemo } from 'react';
import { PropTypes } from 'prop-types';
import { Grid, Typography, Tooltip } from '@mui/material';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { getDateTime } from 'utils/dateFormatter';
import Button from 'components/molecules/Button/index';
import InputField from 'components/molecules/Input/InputField';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
// import CurrencyPoundIcon from '@mui/icons-material/CurrencyPound';
import { useSelector } from 'react-redux';
import { lossLimit } from '../schema';

const renderButtonPair = ({
	setShowCheckbox,
	isSaveDisabled,
	isResetDisabled,
	handleCustomSubmit,
}) => (
	<Grid display="flex" alignItems="right" justifyContent="right">
		<Button
			variant="contained"
			className="btn btn-success ms-2 false"
			disabled={isSaveDisabled}
			onClick={handleCustomSubmit}
		>
			<CheckIcon className="mui-icon-button" />
		</Button>
		<Button
			variant="contained"
			className="btn btn-danger ms-2 false"
			disabled={isResetDisabled}
			onClick={() => {
				setShowCheckbox((showCheckbox) => ({
					...showCheckbox,
					lossCheckbox: true,
				}));
				handleCustomSubmit('reset');
			}}
		>
			<CloseIcon className="mui-icon-button" />
		</Button>
	</Grid>
);

const LossLimit = ({
	showCheckbox,
	setShowCheckbox,
	handleLossLimitSubmit,
	userCurrencySymbol,
	t,
}) => {

	const { gamblingLimit } = useSelector((state) => state.sportbook.userProfile)
	const { userInfo } = useSelector((state)=> state?.sportbook?.userInfo);

	const array = [
		{
			key: 'dailyLossLimit',
			expiry: 'dailyLossExpiry',
		},
		{
			key: 'monthlyLossLimit',
			expiry: 'monthlyLossExpiry',
		},
		{
			key: 'weeklyLossLimit',
			expiry: 'weeklyLossExpiry',
		},
	];

	const userLimitObj = useMemo(() => {
		const returnedObj = {};
		gamblingLimit?.forEach((limitObj) => {
			const objFound = array.find(
				(limitType) => limitType.key === limitObj.key
			);

			if (objFound) {
				returnedObj[objFound.key] = limitObj.value;
				returnedObj[objFound.expiry] = limitObj.expireAt;
			}
		});
		return returnedObj;
	}, [gamblingLimit]);

	const { values, handleChange, handleBlur, validateField, errors, touched } =
		useFormik({
			enableReinitialize: true,
			initialValues: {
				dailyLossLimit: userLimitObj?.dailyLossLimit || '',
				weeklyLossLimit: userLimitObj?.weeklyLossLimit || '',
				monthlyLossLimit: userLimitObj?.monthlyLossLimit || '',
				dailyLossReset: false,
				weeklyLossReset: false,
				monthlyLossReset: false,
			},
			validationSchema: lossLimit({ userLimit: userLimitObj, t }),
		});
	const handleCustomSubmit = async (key, resetString) => {
		await validateField(key);
		if (!errors[key]) {
			const limitId = gamblingLimit.find((limitObj) => limitObj.key === key)?.id;
			handleLossLimitSubmit({
				limitId,
				value: resetString === 'reset' ? null : values[key],
				key,
			});
		}
	};

	const isDailyLimitDisabled =
		new Date(userLimitObj?.dailyLossExpiry).getTime() > new Date().getTime();
	const isWeeklyLimitDisabled =
		new Date(userLimitObj?.weeklyLossExpiry).getTime() > new Date().getTime();
	const isMonthlyLimitDisabled =
		new Date(userLimitObj?.monthlyLossExpiry).getTime() > new Date().getTime();

	return (
		<>
			<Grid>
				<Typography variant="h6" mb={1}>
					{t('lossLimitTilte')}
				</Typography>
				<Typography mb={2}>{t('lossLimitInfo')}</Typography>
			</Grid>

			<Grid className="wagerSection">
				<Grid
					container
					display="flex"
					spacing={{ xs: '0', sm: '2' }}
					alignItems="center"
					marginBottom="10px"
					className="wagerInputs"
				>
					<Grid item xs={12} sm={3}>
						<Typography>Daily Limit</Typography>
					</Grid>
					<Grid item xs={12} sm={6} className="inputIcon">
						<Typography>{userCurrencySymbol}</Typography>
						<Tooltip
							title={
								userLimitObj?.dailyLossExpiry && isDailyLimitDisabled ? (
									<Typography className="d-block text-warning limitExpiry ">
										{!userInfo?.responsibleGambling ? (`${t('cannotBeEdited')}
										${getDateTime(userLimitObj?.dailyLossExpiry)}`) : "Disabled from admin end"}
									</Typography>
								) : null
							}
							placement="top"
						>
							<span>
								<InputField
									name="dailyLossLimit"
									placeholder={userInfo?.responsibleGambling ? "Disabled from admin end" : t('enterAmount')}
									value={values?.dailyLossLimit}
									onChange={handleChange}
									onBlur={handleBlur}
									disabled={isDailyLimitDisabled || userInfo?.responsibleGambling}
								/>
								{renderButtonPair({
									handleCustomSubmit: (resetString) =>
										handleCustomSubmit('dailyLossLimit', resetString),
									setShowCheckbox,
									isSaveDisabled:
										!values?.dailyLossLimit ||
										values?.dailyLossLimit === userLimitObj?.dailyLossLimit ||
										'',
									isResetDisabled:
										!userLimitObj?.dailyLossLimit ||
										(showCheckbox?.lossCheckbox && !values?.dailyLossReset) ||
										isDailyLimitDisabled,
								})}
							</span>
						</Tooltip>
						{userLimitObj?.dailyLossExpiry && isDailyLimitDisabled && (
							<span className="limit-info">
								<InfoSharpIcon />
							</span>
						)}

						<div className="text-danger small">
							{touched.dailyLossLimit && errors.dailyLossLimit}
						</div>
					</Grid>
				</Grid>

				<Grid
					container
					display="flex"
					spacing={{ xs: '0', sm: '2' }}
					alignItems="center"
					marginBottom="10px"
					className="wagerInputs"
				>
					<Grid item xs={12} sm={3}>
						<Typography>Weekly Limit</Typography>
					</Grid>
					<Grid item xs={12} sm={6} className="inputIcon">
						<Typography>{userCurrencySymbol}</Typography>
						<Tooltip
							title={
								userLimitObj?.weeklyLossExpiry && isWeeklyLimitDisabled ? (
									<Typography className="d-block text-warning limitExpiry ">
										{!userInfo?.responsibleGambling ? (`${t('cannotBeEdited')}
										${getDateTime(userLimitObj?.weeklyLossExpiry)}`) : "Disabled from admin end"}
									</Typography>
								) : null
							}
							placement="top"
						>
							<span>
								<InputField
									name="weeklyLossLimit"
									placeholder={userInfo?.responsibleGambling ? "Disabled from admin end" : t('enterAmount')}
									value={values?.weeklyLossLimit}
									onChange={handleChange}
									onBlur={handleBlur}
									disabled={isWeeklyLimitDisabled || userInfo?.responsibleGambling}
								/>
								{renderButtonPair({
									handleCustomSubmit: (resetString) =>
										handleCustomSubmit('weeklyLossLimit', resetString),
									setShowCheckbox,
									isSaveDisabled:
										!values?.weeklyLossLimit ||
										values?.weeklyLossLimit === userLimitObj?.weeklyLossLimit ||
										'',
									isResetDisabled:
										!userLimitObj?.weeklyLossLimit ||
										(showCheckbox?.lossCheckbox && !values?.weeklyLossReset) ||
										isWeeklyLimitDisabled,
								})}
							</span>
						</Tooltip>
						{userLimitObj?.weeklyLossExpiry && isWeeklyLimitDisabled && (
							<span className="limit-info">
								<InfoSharpIcon />
							</span>
						)}

						<div className="text-danger small">
							{touched.weeklyLossLimit && errors.weeklyLossLimit}
						</div>
					</Grid>
				</Grid>

				<Grid
					container
					display="flex"
					spacing={{ xs: '0', sm: '2' }}
					alignItems="center"
					marginBottom="10px"
					className="wagerInputs"
				>
					<Grid item xs={12} sm={3}>
						<Typography>Monthly Limit</Typography>
					</Grid>
					<Grid item xs={12} sm={6} className="inputIcon">
						<Typography>{userCurrencySymbol}</Typography>
						<Tooltip
							title={
								userLimitObj?.monthlyLossExpiry && isMonthlyLimitDisabled ? (
									<Typography className="d-block text-warning limitExpiry">
  {!userInfo?.responsibleGambling ? (
    <>
      {t('cannotBeEdited')}
      {getDateTime(userLimitObj?.monthlyLossExpiry)}
    </>
  ) : (
    "Disabled from admin end"
  )}
</Typography>
								) : null
							}
							placement="top"
						>
							<span>
								<InputField
									name="monthlyLossLimit"
									placeholder={userInfo?.responsibleGambling ? "Disabled from admin end" : t('enterAmount')}
									value={values?.monthlyLossLimit}
									onChange={handleChange}
									onBlur={handleBlur}
									disabled={isMonthlyLimitDisabled || userInfo?.responsibleGambling}
								/>
								{renderButtonPair({
									handleCustomSubmit: (resetString) =>
										handleCustomSubmit('monthlyLossLimit', resetString),
									setShowCheckbox,
									isSaveDisabled:
										!values?.monthlyLossLimit ||
										values?.monthlyLossLimit ===
											userLimitObj?.monthlyLossLimit ||
										'',
									isResetDisabled:
										!userLimitObj?.monthlyLossLimit ||
										(showCheckbox?.lossCheckbox && !values?.monthlyLossReset) ||
										isMonthlyLimitDisabled,
								})}
							</span>
						</Tooltip>
						{userLimitObj?.monthlyLossExpiry && isMonthlyLimitDisabled && (
							<span className="limit-info">
								<InfoSharpIcon />
							</span>
						)}
						<div className="text-danger small">
							{touched.monthlyLossLimit && errors.monthlyLossLimit}
						</div>
					</Grid>
				</Grid>
			</Grid>
		</>
	);
};
LossLimit.propTypes = {
	userDetails: PropTypes.shape({
		currencyCode: PropTypes.string,
		userLimit: PropTypes.shape({
			monthlyLossLimit: PropTypes.number,
			monthlyLossUpdatedAt: PropTypes.string,
			monthlyLossUsedLimit: PropTypes.number,
			monthlyLossExpiry: PropTypes.string,
			weeklyLossUpdatedAt: PropTypes.string,
			weeklyLossLimit: PropTypes.number,
			weeklyLossUsedLimit: PropTypes.number,
			weeklyLossExpiry: PropTypes.string,
			dailyLossLimit: PropTypes.number,
			dailyLossUpdatedAt: PropTypes.string,
			dailyLossExpiry: PropTypes.string,
			dailyLossUsedLimit: PropTypes.number,
		}),
	}).isRequired,
	handleLossLimitSubmit: PropTypes.func.isRequired,
	showCheckbox: PropTypes.shape({
		wagerCheckbox: PropTypes.bool,
		lossCheckbox: PropTypes.bool,
		depositCheckbox: PropTypes.bool,
	}).isRequired,
	showInput: PropTypes.shape({
		wagerInput: PropTypes.bool,
		lossInput: PropTypes.bool,
		depositInput: PropTypes.bool,
	}).isRequired,
	setShowCheckbox: PropTypes.func.isRequired,
	t: PropTypes.func.isRequired,
	userCurrencySymbol: PropTypes.string.isRequired,
};

export default LossLimit;
