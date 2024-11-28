import React, { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Form, Formik, ErrorMessage } from 'formik';
import Button from 'components/molecules/Button/index';
import { ProfileUserIcon } from 'components/ui-kit/Icons/iconComponents/ProfileUserIcon';
import { LOADER_HANDLER_TYPES, ROUTE_PATHS } from 'constants/index';
import InputField from 'components/molecules/Input/InputField';
// import { FormGroup, FormControlLabel, Checkbox, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import Loader from 'components/ui-kit/Loader/index';
import { Buffer } from 'buffer';
import { changePasswordSchema } from './schema';
import { updateUserProfileStart } from '../../../redux-saga/redux/userProfile/index';

const ChangePassword = () => {
	const { pathname } = useLocation();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	// const {  userInfoLoading } = useSelector((state) => state.sportbook.userInfo);
	const { loading } = useSelector((state) => state.sportbook.userProfile);

	const handleChangePassword = (formData, actions) => {
		
		const tempFormData = { ...formData };
		if (tempFormData.oldPassword.length > 2) {
			tempFormData.oldPassword = Buffer.from(tempFormData.oldPassword).toString(
				'base64'
			);
			tempFormData.newPassword = Buffer.from(
				tempFormData.newPassword
			).toString('base64');
		}

		dispatch(updateUserProfileStart({
			params:tempFormData,			
		}))
		//    actions.resetForm()
	
	};

	const formik = useRef();
	// const [isChecked, setIsChecked] = useState(false);
	return (
		<>
			{/* <Box sx={{ mb: 2 }}>
				<FormGroup className="checkBox">
					<FormControlLabel
						style={{ color: 'white' }}
						control={
							<Checkbox
								checked={isChecked}
								onChange={(event) => setIsChecked(event.target.checked)}
							/>
						}
						label={t('wantToChangePass')}
					/>
				</FormGroup>
			</Box> */}

			<div
				className={`tab-pane fade ${
					pathname === ROUTE_PATHS.PROFILE ? 'show active' : ''
				}`}
				id="v-pills-profile"
				role="tabpanel"
				aria-labelledby="v-pills-profile-tab"
			>
				<div className="profile-tab-content-wrap">
					<Formik
						enableReinitialize
						innerRef={formik}
						initialValues={{
							oldPassword: '',
							newPassword: '',
						}}
						validationSchema={changePasswordSchema(t)}
						validateOnMount
						validateOnBlur
						validateOnChange
						onSubmit={(formValues, actions) =>{
							handleChangePassword(formValues, actions)
						}							
						}
					>
						{({ handleBlur, handleChange }) => (
							<Form autoComplete="off">
								<div className="profile-heading mb-3">
									<h4 className="m-0">
										<ProfileUserIcon /> {t('Change Password')}
									</h4>
								</div>
								<div className="row signup-form-detail">
									<div className="form-group col-lg-6 col-sm-12">
										<InputField
											type="password"
											placeholder="********"
											className="form-control"
											id="oldPassword"
											name="oldPassword"
											onChange={handleChange}
											onBlur={handleBlur}
											maxLength={50}
											minLength={8}
											haslabel="yes"
											required
											labeltext={t('oldPassword')}
										/>
										<ErrorMessage
											component="div"
											name="oldPassword"
											className="error-message"
										/>
									</div>
									<div className="form-group col-lg-6 col-sm-12">
										<InputField
											type="password"
											placeholder="********"
											className="form-control"
											id="newPassword"
											name="newPassword"
											onChange={handleChange}
											onBlur={handleBlur}
											maxLength={50}
											minLength={8}
											haslabel="yes"
											required
											labeltext={t('newPassword')}
										/>
										<ErrorMessage
											component="div"
											name="newPassword"
											className=" error-message "
										/>
									</div>
								</div>

								<div className="auth-btn-wrap w-100 d-flex justify-content-end align-items-center">
									<Button
										type="submit"
										disabled={loading}
										className="btn btn-primary"
										style={{
											margin: '10px',
											marginLeft: '600px',
										}}
										buttonlabel={
											loading ? (
												<Loader variant={LOADER_HANDLER_TYPES.submit} />
											) : (
												<span>{t('update')}</span>
											)
										}
									/>
								</div>
							</Form>
						)}
					</Formik>
				</div>
			</div>
		</>
	);
};

export default React.memo(ChangePassword);
