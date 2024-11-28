import React from 'react';
import { useTranslation } from 'react-i18next';
import { Typography, Grid } from '@mui/material';
import { ErrorMessage, Form, Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import TextArea from 'components/form/form-elements/TextArea';
import InputField from 'components/molecules/Input/InputField';
import Button from 'components/molecules/Button/index';
import Loader from 'components/ui-kit/Loader/index';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import { disputeQueryRaiseRequest } from 'redux-thunk/thunk/disputeResolution.thunk';

import { disputeSchema } from '../schema';

// import metamaskIcon from '../../components/ui-kit/Icons/svg/metamask.svg';
// import { userLoginSchema } from './schema';

// eslint-disable-next-line react/prop-types
const CreateDispute = ({ setTabToShow }) => {
	const { t } = useTranslation();

	const { disputeTicketLoading } = useSelector(
		(state) => state.disputeResolution
	);

	const dispatch = useDispatch();

	const handleDisputeSubmit = (formData, actions) => {
		dispatch(
			disputeQueryRaiseRequest({
				payload: {
					subject: formData?.subject,
					message: formData?.message,
				},
				callBack: actions.resetForm,
				setTabToShow,
			})
		);
	};
	return (
		<Grid className="profile-card-wrap ">
			<Grid className="refer_heading">
				{/* <Typography variant="h6" mb={1}>
						{t('referral')}
					</Typography> */}
				<Typography
					variant="h2"
					mb={1}
					sx={{
						color: 'rgb(255, 232, 26)',
						fontSize: '2.25rem',
						fontWeight: 500,

						// textDecorationLine: 'line-through',
						textDecorationColor: 'red',
					}}
				>
					Raise your Query
				</Typography>
			</Grid>
			<Formik
				enableReinitialize
				initialValues={{ subject: '', message: '' }}
				validationSchema={disputeSchema()}
				onSubmit={(formData, actions) => handleDisputeSubmit(formData, actions)}
			>
				{({ values, setFieldValue, handleBlur, handleSubmit }) => (
					<Form autoComplete="off" style={{ marginTop: '35px' }}>
						<Grid className="wagerSection">
							<Grid
								container
								display="flex"
								spacing={{ xs: '0', sm: '2' }}
								alignItems="center"
								marginBottom="10px"
								className="wagerInputs "
							>
								<Grid item xs={12} sm={2}>
									<Typography>{t('Subject')}</Typography>
								</Grid>
								<Grid xs={12} sm={6} className="threadSection">
									<Grid className="inputIcon" spacing={2}>
										<InputField
											name="subject"
											className="referral_input"
											type="text"
											id="textToCopy"
											value={values.subject}
											onChange={(e) => {
												setFieldValue('subject', e.target.value);
											}}
											placeholder={t('Subject')}
											onBlur={handleBlur}
										/>
										<ErrorMessage
											component="div"
											name="subject"
											className="color-red text-danger login-input  ms-2 d-flex"
										/>
									</Grid>
								</Grid>
							</Grid>
							<Grid
								container
								display="flex"
								spacing={{ xs: '0', sm: '2' }}
								alignItems="center"
								marginBottom="10px"
								className="wagerInputs threadSection"
							>
								<Grid item xs={12} sm={2}>
									<Typography>{t('Message')}</Typography>
								</Grid>
								<Grid xs={12} sm={6}>
									<Grid className="inputIcon" spacing={2}>
										<TextArea
											style={{ color: 'white' }}
											name="message"
											// className="referral_input"
											type="text"
											id="textToCopy"
											value={values.message}
											placeholder={t('Message')}
											onChange={(e) => {
												setFieldValue('message', e.target.value);
											}}
											onBlur={handleBlur}
										/>
										<ErrorMessage
											component="div"
											name="message"
											className="color-red text-danger login-input  ms-2 d-flex"
										/>
									</Grid>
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
								{' '}
								<Grid
									style={{ marginTop: '15px' }}
									xs={12}
									sx={{ display: 'flex', justifyContent: 'space-between' }}
								>
									<Button
										disabled={disputeTicketLoading}
										type="button"
										className="btn btn-secondary"
										onClick={() => setTabToShow(false)}
										buttonlabel={
											disputeTicketLoading ? (
												<Loader variant={LOADER_HANDLER_TYPES.submit} />
											) : (
												<span>{t('Back')}</span>
											)
										}
									/>
									<Button
										disabled={disputeTicketLoading}
										type="button"
										className="btn btn-secondary"
										onClick={handleSubmit}
										buttonlabel={
											disputeTicketLoading ? (
												<Loader variant={LOADER_HANDLER_TYPES.submit} />
											) : (
												<span>{t('Submit')}</span>
											)
										}
									/>
								</Grid>
							</Grid>
						</Grid>
					</Form>
				)}
			</Formik>
		</Grid>
	);
};
export default CreateDispute;
