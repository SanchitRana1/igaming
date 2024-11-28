/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/alt-text */
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Typography, Grid } from '@mui/material';
import { ErrorMessage, Form, Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import TextArea from 'components/form/form-elements/TextArea';
import moment from 'moment';
import Button from 'components/molecules/Button/index';
import Loader from 'components/ui-kit/Loader/index';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import Avatar from '@mui/material/Avatar';
import { deepOrange } from '@mui/material/colors';
import {
	queryRaiseDetailsRequest,
	threadQueryRaiseRequest,
} from 'redux-thunk/thunk/disputeResolution.thunk';

import { disputeMessageSchema } from '../schema';

// eslint-disable-next-line react/prop-types
const DisputeResolutionDetail = ({ setTabToShow, id }) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [showPopup, setShowPopup] = useState(false);
	const { user } = useSelector((state) => state.user);
	const { disputeTicketLoading, disputeTicketDetailsData } = useSelector(
		(state) => state.disputeResolution
	);

	const handleDisputeSubmit = (formData, actions) => {
		dispatch(
			threadQueryRaiseRequest({
				payload: {
					threadId: id,
					message: formData?.message,
				},
				callBack: actions.resetForm,
			})
		);
	};
	useEffect(() => {
		dispatch(
			queryRaiseDetailsRequest({
				threadId: id,
			})
		);
	}, []);

	// const [visibleStates, setVisibleStates] = useState({ ids: null });
	// const handleToggleVisibility = (ids) => () => {
	// 	setVisibleStates((prevStates) => ({
	// 		...prevStates,
	// 		[ids]: !prevStates[ids], // Toggle the visibility for the specific user ID
	// 	}));
	// };

	return (
		<Grid className="profile-card-wrap_dis ">
			<Grid className="refer_heading">
				{/* <Typography variant="h6" mb={1}>
						{t('referral')}
					</Typography> */}
				<Typography
					variant="h4"
					mb={1}
					sx={{
						color: 'rgb(255, 232, 26)',
						fontSize: '1.25rem',
						fontWeight: 500,

						// textDecorationLine: 'line-through',
						textDecorationColor: 'red',
					}}
				>
					Query Details
				</Typography>
			</Grid>
			<Grid className="thread_message">
				<Grid style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
					<Avatar sx={{ bgcolor: deepOrange[500] }}>
						{user?.user?.username.charAt(0).toUpperCase()}
					</Avatar>
					<Typography>{user?.user?.username}</Typography>
				</Grid>
				<Grid style={{ display: 'flex', justifyContent: 'space-between' }}>
					<span style={{ marginLeft: '46px' }}>
						{disputeTicketDetailsData?.mainThread?.subject}
					</span>
					<Grid>
						{moment(disputeTicketDetailsData?.mainThread?.createAt).format(
							'MMM Do YY, h:mm a'
						)}
					</Grid>
				</Grid>
			</Grid>

			{disputeTicketDetailsData?.mainThread?.threadMessages?.map((thread) => (
				<Grid
					// className={
					// 	visibleStates[thread?.id] ? 'button_clicked' : 'thread_message'
					// }
					// onClick={handleToggleVisibility(thread?.id)}
					className="button_clicked"
				>
					<Grid style={{ display: 'flex' }}>
						<Typography
							style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
						>
							{thread?.adminUser ? (
								<Avatar sx={{ bgcolor: deepOrange[500] }}>
									{thread?.adminUser?.username.charAt(0).toUpperCase()}
								</Avatar>
							) : (
								<Avatar sx={{ bgcolor: deepOrange[500] }}>
									{thread?.user?.username.charAt(0).toUpperCase()}
								</Avatar>
							)}
							{thread?.adminUser
								? thread?.adminUser?.username
								: thread?.user?.username}
						</Typography>
					</Grid>
					{thread?.threadAttachements?.[0]?.filePath && (
						<img
							src={thread?.threadAttachements?.[0]?.filePath}
							style={{ width: '50px', height: '50px', marginTop: '20px' }}
						/>
					)}
					<Grid style={{ display: 'flex', justifyContent: 'space-between' }}>
						{' '}
						<span style={{ marginLeft: '46px' }}>{thread?.content}</span>
						<Grid>{moment(thread?.createAt).format('MMM Do YY, h:mm a')}</Grid>
					</Grid>
				</Grid>
			))}
			{!showPopup && (
				<Grid xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
					<Button
						style={{ marginTop: '20px' }}
						disabled={disputeTicketLoading}
						type="button"
						className="btn btn-secondary"
						onClick={() => setShowPopup(true)}
						buttonlabel={
							disputeTicketLoading ? (
								<Loader variant={LOADER_HANDLER_TYPES.submit} />
							) : (
								<span>{t('Reply')}</span>
							)
						}
					/>
					<Button
						style={{ marginTop: '20px' }}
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
				</Grid>
			)}

			{showPopup && (
				<Formik
					enableReinitialize
					initialValues={{ subject: '', message: '' }}
					validationSchema={disputeMessageSchema()}
					onSubmit={(formData, actions) =>
						handleDisputeSubmit(formData, actions)
					}
				>
					{({ values, setFieldValue, handleBlur, handleSubmit }) => (
						<Form autoComplete="off" style={{ marginTop: '35px' }}>
							<Grid className="message_box">
								<Grid
									container
									display="flex"
									spacing={{ xs: '0', sm: '2' }}
									alignItems="center"
									marginBottom="10px"
									className="wagerInputs"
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
									<Grid
										xs={12}
										sx={{ display: 'flex', justifyContent: 'space-between' }}
									>
										{showPopup && (
											<Button
												disabled={disputeTicketLoading}
												type="button"
												className="btn btn-secondary"
												onClick={() => setShowPopup(false)}
												buttonlabel={
													disputeTicketLoading ? (
														<Loader variant={LOADER_HANDLER_TYPES.submit} />
													) : (
														<span>{t('Back')}</span>
													)
												}
											/>
										)}{' '}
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
			)}
		</Grid>
	);
};
export default DisputeResolutionDetail;
