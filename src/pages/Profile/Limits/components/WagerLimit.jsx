/* eslint-disable no-shadow */
import React, { useMemo } from 'react';
import { useFormik } from 'formik';
import { PropTypes } from 'prop-types';
import { isMobile } from 'react-device-detect';
import { Typography, Grid, Tooltip } from '@mui/material';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { getDateTime } from 'utils/dateFormatter';
import Button from 'components/molecules/Button/index';
import InputField from 'components/molecules/Input/InputField';
import { useSelector } from 'react-redux';
import { wagerLimit } from '../schema';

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
					wagerCheckbox: true,
				}));
				handleCustomSubmit('reset');
			}}
		>
			<CloseIcon className="mui-icon-button" />
		</Button>
	</Grid>
);

const WagerLimit = ({
	setShowCheckbox,
	t,
	showCheckbox,
	handleWagerLimitSubmit,
	userCurrencySymbol,
}) => {

	const { gamblingLimit } = useSelector((state) => state.sportbook.userProfile)
	const { userInfo } = useSelector((state)=> state?.sportbook?.userInfo);

	const array = [
		{
			key: 'dailyBetLimit',
			expiry: 'dailyBetExpiry',
		},
		{
			key: 'monthlyBetLimit',
			expiry: 'monthlyBetExpiry',
		},
		{
			key: 'weeklyBetLimit',
			expiry: 'weeklyBetExpiry',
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

	const { values, errors, validateField, handleChange, handleBlur, touched } =
		useFormik({
			enableReinitialize: true,
			initialValues: {
				dailyBetLimit: userLimitObj?.dailyBetLimit || '',
				weeklyBetLimit: userLimitObj?.weeklyBetLimit || '',
				monthlyBetLimit: userLimitObj?.monthlyBetLimit || '',
				dailyBetReset: false,
				weeklyBetReset: false,
				monthlyBetReset: false,
			},
			validationSchema: wagerLimit({ userLimit: userLimitObj, t }),
		});

	const handleCustomSubmit = (key, resetString) => {
		validateField(key);
		if (!errors[key]) {
			const limitId = gamblingLimit.find((limitObj) => limitObj.key === key)?.id;
			handleWagerLimitSubmit({
				limitId,
				value: resetString === 'reset' ? null : values[key],
				key,
			});
		}
	};

	const isDailyLimitDisabled =
		new Date(userLimitObj?.dailyBetExpiry).getTime() > new Date().getTime();
	const isWeeklyLimitDisabled =
		new Date(userLimitObj?.weeklyBetExpiry).getTime() > new Date().getTime();
	const isMonthlyLimitDisabled =
		new Date(userLimitObj?.monthlyBetExpiry).getTime() > new Date().getTime();

	return (
		<>
			<Grid>
				<Typography variant="h6" mb={1}>
					{t('wagerLimitTitle')}
				</Typography>
				<Typography mb={2}>{t('wagerLimitInfo')}</Typography>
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
								userLimitObj?.dailyBetExpiry && isDailyLimitDisabled ? (
									<Typography className="d-block text-warning limitExpiry">
    {!userInfo?.responsibleGambling 
        ? `${t('cannotBeEdited')} ${getDateTime(userLimitObj?.dailyBetExpiry)}` 
        : "Disabled from admin end"}
</Typography>
								) : null
							}
							placement="top"
						>
							<span>
								<InputField
									// className="form-control shadow-none col-2"
									labeltext={`${userCurrencySymbol}`}
									name="dailyBetLimit"
									placeholder={userInfo?.responsibleGambling ? "Disabled from admin end" : t('enterAmount')}
									value={values?.dailyBetLimit}
									onChange={handleChange}
									onBlur={handleBlur}
									disabled={isDailyLimitDisabled  || userInfo?.responsibleGambling}
								/>
								{renderButtonPair({
									handleCustomSubmit: (resetString) =>
										handleCustomSubmit('dailyBetLimit', resetString),
									setShowCheckbox,
									isSaveDisabled:
										!values?.dailyBetLimit ||
										values?.dailyBetLimit ===
											(userLimitObj?.dailyBetLimit || ''),
									isResetDisabled:
										!userLimitObj?.dailyBetLimit ||
										(showCheckbox?.wagerCheckbox && !values?.dailyBetReset) ||
										isDailyLimitDisabled,
								})}
							</span>
						</Tooltip>

						{userLimitObj?.dailyBetExpiry &&
							new Date(userLimitObj?.dailyBetExpiry) > new Date() && (
								<span className="limit-info">
									<InfoSharpIcon title="not able to edit"/>
								</span>
							)}

						{/* <ErrorMessage
              component='div'
              name='dailyBetLimit'
              className='text-danger small'
            /> */}
						<div className="text-warning small">
							{isMobile && userLimitObj?.dailyBetExpiry && `${t('cannotBeEdited')} ${getDateTime(userLimitObj?.dailyBetExpiry)}`}
						</div>
						<div className="text-danger small">
							{touched.dailyBetLimit && errors.dailyBetLimit}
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
								userLimitObj?.weeklyBetExpiry && isWeeklyLimitDisabled ? (
									<Typography className="d-block text-warning limitExpiry">
  {!userInfo?.responsibleGambling ? (
    <>
      {t('cannotBeEdited')}
      {getDateTime(userLimitObj?.weeklyBetExpiry)}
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
									// className="form-control shadow-none col-2"
									name="weeklyBetLimit"
									placeholder={userInfo?.responsibleGambling ? "Disabled from admin end" : t('enterAmount')}
									value={values?.weeklyBetLimit}
									onChange={handleChange}
									onBlur={handleBlur}
									disabled={isWeeklyLimitDisabled || userInfo?.responsibleGambling}
								/>
							</span>
							{renderButtonPair({
								handleCustomSubmit: (resetString) =>
									handleCustomSubmit('weeklyBetLimit', resetString),
								setShowCheckbox,
								isSaveDisabled:
									!values?.weeklyBetLimit ||
									values?.weeklyBetLimit ===
										(userLimitObj?.weeklyBetLimit || ''),
								isResetDisabled:
									!userLimitObj?.weeklyBetLimit ||
									(showCheckbox?.wagerCheckbox && !values?.weeklyBetReset) ||
									isWeeklyLimitDisabled,
							})}
						</Tooltip>
						{userLimitObj?.weeklyBetExpiry && isWeeklyLimitDisabled && (
							<span className="limit-info">
								<InfoSharpIcon />
							</span>
						)}
						<div className="text-warning small">
							{isMobile && userLimitObj?.weeklyBetExpiry && `${t('cannotBeEdited')} ${getDateTime(userLimitObj?.weeklyBetExpiry)}`}
						</div>
						<div className="text-danger small">
							{touched.weeklyBetLimit && errors.weeklyBetLimit}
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
								userLimitObj?.monthlyBetExpiry && isMonthlyLimitDisabled ? (
								<Typography className="d-block text-warning limitExpiry">
  {!userInfo?.responsibleGambling ? (
    <>
      {t('cannotBeEdited')}
      {getDateTime(userLimitObj?.monthlyBetExpiry)}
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
									// className="form-control shadow-none col-2"
									name="monthlyBetLimit"
									placeholder={userInfo?.responsibleGambling ? "Disabled from admin end" : t('enterAmount')}
									value={values?.monthlyBetLimit}
									onChange={handleChange}
									onBlur={handleBlur}
									disabled={isMonthlyLimitDisabled || userInfo?.responsibleGambling}
								/>
							</span>
							{renderButtonPair({
								handleCustomSubmit: (resetString) =>
									handleCustomSubmit('monthlyBetLimit', resetString),
								setShowCheckbox,
								isSaveDisabled:
									!values?.monthlyBetLimit ||
									values?.monthlyBetLimit ===
										(userLimitObj?.monthlyBetLimit || ''),
								isResetDisabled:
									!userLimitObj?.monthlyBetLimit ||
									(showCheckbox?.wagerCheckbox && !values?.monthlyBetReset) ||
									isMonthlyLimitDisabled,
							})}
						</Tooltip>
						{userLimitObj?.monthlyBetExpiry && isMonthlyLimitDisabled && (
							<span className="limit-info">
								<InfoSharpIcon />
							</span>
						)}
						<div className="text-warning small">
							{isMobile && userLimitObj?.monthlyBetExpiry && `${t('cannotBeEdited')} ${getDateTime(userLimitObj?.monthlyBetExpiry)}`}
						</div>
						<div className="text-danger small">
							{touched.monthlyBetLimit && errors.monthlyBetLimit}
						</div>
					</Grid>
				</Grid>
			</Grid>
		</>
	);
};
WagerLimit.propTypes = {
	userDetails: PropTypes.shape({
		currencyCode: PropTypes.string,
		userLimit: PropTypes.shape({
			dailyBetLimit: PropTypes.number,
			monthlyBetLimit: PropTypes.number,
			monthlyBetUpdatedAt: PropTypes.string,
			currencyCode: PropTypes.string,
			monthlyBetUsedLimit: PropTypes.number,
			weeklyBetLimit: PropTypes.number,
			dailyBetExpiry: PropTypes.string,
			dailyBetUsedLimit: PropTypes.number,
			dailyBetUpdatedAt: PropTypes.string,
			monthlyBetExpiry: PropTypes.string,
			weeklyBetUpdatedAt: PropTypes.string,
			weeklyBetExpiry: PropTypes.string,
			weeklyBetUsedLimit: PropTypes.number,
		}),
		gamblingLimit: PropTypes.arrayOf(
			PropTypes.objectOf(
				PropTypes.oneOfType([
					PropTypes.string,
					PropTypes.number,
					PropTypes.bool,
				])
			)
		),
	}).isRequired,
	handleWagerLimitSubmit: PropTypes.func.isRequired,
	showInput: PropTypes.shape({
		wagerInput: PropTypes.bool,
		lossInput: PropTypes.bool,
		depositInput: PropTypes.bool,
	}).isRequired,
	// setShowInput: PropTypes.func.isRequired,
	setShowCheckbox: PropTypes.func.isRequired,
	t: PropTypes.func.isRequired,
	showCheckbox: PropTypes.shape({
		wagerCheckbox: PropTypes.bool,
		lossCheckbox: PropTypes.bool,
		depositCheckbox: PropTypes.bool,
	}).isRequired,
	userCurrencySymbol: PropTypes.string.isRequired,
};
export default WagerLimit;
