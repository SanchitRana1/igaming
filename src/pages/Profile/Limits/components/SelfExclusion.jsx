/* eslint-disable no-unsafe-optional-chaining */
import { ErrorMessage, Formik } from 'formik';
import React from 'react';
import { makeStyles } from '@mui/styles';
import {CircularProgress } from "@mui/material";
import { useSelector } from 'react-redux';
import { PropTypes } from 'prop-types';
// import '../../../scss/pages/Limits.scss'
import Button from 'components/molecules/Button/index';
import { Typography } from '@mui/material/index';
// import { ReactSelect } from 'components/molecules/ReactSelect/index'
import Select from 'react-select';
// import Creatable from 'react-select/creatable';
import { colourStyles } from 'components/molecules/ReactSelect/style';
import { selfExclusion } from '../schema';
// import Loader from 'components/ui-kit/Loader/index';

const SelfExclusion = ({ handleSelfExclusion, t }) => {
	const options = [
		{ value: '1d', label: '1 Day' },
		{ value: '7d', label: '7 Days' },
		{ value: '30d', label: '30 Days' },
		{ value: '6M', label: ' 6 Months' },
		{ value: '12M', label: ' 12 Months' },
		{ value: -1, label: ' Permanent' },
	];

	const useStyles = makeStyles({
		circularProgress: {
		  color: 'black !important' , // Set color to black
		  marginTop:"6px !important"
		},
	  });

	  const classes = useStyles();

	const { selfExecutionLoading } = useSelector((state) => state.sportbook.userProfile)
	const { userInfo } = useSelector(state => state?.sportbook?.userInfo)

	return (
		<Formik
			enableReinitialize
			initialValues={{
				timePeriod: '',
				portal: 'current',
			}}
			validationSchema={selfExclusion(t)}
			onSubmit={(formValues) => {
				handleSelfExclusion(formValues);
			}}
		>
			{({ handleSubmit, setFieldValue }) => (
				<form className="mt-2">
					<Typography variant="h6">{t('selfExclusion')}</Typography>

					<div>
						<div>
							<Typography>{t('selfExclusionLimitInfo')}</Typography>
							<small className="d-block mb-1 mt-2">{t('timePeriod')}</small>
							<div className="d-flex flex-wrap justify-content-between take-break-section w-100">
								<div className="d-flex gap-4 w-100">
									{/* <Creatable
										type="number"
										placeholder="Enter or select an option"
										isClearable
										styles={colourStyles}
										options={options}
										onChange={(selectedOption) =>
											setFieldValue(
												'timePeriod',
												selectedOption?.value
												// `${(new Date().setMonth(
												//   new Date().getMonth() + selectedOption?.value
												// ) -
												//   new Date().getTime()) /
												// (1000 * 60 * 60 * 24)
												// }`
											)
										}
										className="w-50"
									/> */}
									<Select
									value={options.find(option => option.value === userInfo?.selfExclusion)}
									placeholder="Select an option"
									isClearable
									styles={colourStyles}
									classNamePrefix="react-select-custom-style"
									options={options}
									onChange={(selectedOption) =>
										setFieldValue('timePeriod', selectedOption?.value)
									}
									className="w-50"
								/>
				<div className="d-flex justify-content-between align-items-center">
										<Button
											type="submit"
											className="btn btn-primary  ms-2"
											onClick={handleSubmit}
											disabled={selfExecutionLoading ? true : false}
										>
								
				
	{selfExecutionLoading ?	<CircularProgress size={22}  className={classes.circularProgress} />	:	<span>{t('signupConfirm')}</span>}
										</Button>
									</div>
								</div>
								{/* <Button
								className="btn btn-days"
								type="button"
								active={
									parseInt(values?.timePeriod, 10) <= 186 &&
									values?.timePeriod !== '-1'
								} // number of days are less than 6 months
								onClick={() =>
									setFieldValue(
										'timePeriod',
										`${
											(new Date().setMonth(new Date().getMonth() + 6) -
												new Date().getTime()) /
											(1000 * 60 * 60 * 24)
										}`
									)
								}
							>
								6 {t('months')}
							</Button>
							<Button
								className="btn btn-days"
								type="button"
								active={parseInt(values?.timePeriod, 10) > 186} // number of days are greater than 6 months
								onClick={() =>
									setFieldValue(
										'timePeriod',
										`${
											(new Date().setYear(new Date().getFullYear() + 1) -
												new Date().getTime()) /
											(1000 * 60 * 60 * 24)
										}`
									)
								}
							>
								12 {t('months')}
							</Button>
							<Button
								className="btn btn-days"
								type="button"
								active={values?.timePeriod === '-1'}
								onClick={() => setFieldValue('timePeriod', '-1')}
							>
								{t('permanent')}
							</Button> */}
							</div>

							<ErrorMessage
								component="div"
								name="timePeriod"
								className="text-warning"
							/>
						</div>
					</div>
				</form>
			)}
		</Formik>
	);
};
SelfExclusion.propTypes = {
	handleSelfExclusion: PropTypes.func.isRequired,
	t: PropTypes.func.isRequired,
};

export default SelfExclusion;
