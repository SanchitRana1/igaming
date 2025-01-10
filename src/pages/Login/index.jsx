import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Buffer } from 'buffer';

import Tooltip from 'rc-tooltip';
// import Divider from '@mui/material/Divider';

// import { initialize } from 'scripts/push_notification';
// import { AuthBackgroundPng } from 'components/ui-kit/Icons/png/index';
import './login.scss';
import { ErrorMessage, Form, Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import {} from // forgetPassword,
'redux-thunk/thunk/auth.thunk';
import Loader from 'components/ui-kit/Loader/index';
import { LOADER_HANDLER_TYPES, ROUTE_PATHS } from 'constants/index.js';
// import SocialLinks from '../SocialLinks/index'
import InputField from 'components/molecules/Input/InputField';
import Button from 'components/molecules/Button/index';
import { getTournamentTransactionsDetails } from 'redux-thunk/thunk/tournament.thunk';
import { Close } from '@mui/icons-material/index';
import {
	loginStart,
	metamaskLoginStart,
	phantomLoginStart,
	setUserLoginPopup,
} from '../../redux-saga/redux/authentication/index';

// import metamaskIcon from '../../components/ui-kit/Icons/svg/metamask.svg';
import { userLoginSchema } from './schema';
import { getUserInfoStart } from '../../redux-saga/redux/user/index';

const Login = () => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { settingData } = useSelector((state) => state.general);
	const { metamaskLoading, phantomLoading } = useSelector(
		(state) => state?.sportbook?.authentication
	);

	const { isLoggedIn, loading } = useSelector(
		(state) => state?.sportbook?.authentication
	);

	const modalCloseHandler = () => {
		dispatch(setUserLoginPopup(false));
	};

	// const { loginMetamaskLoading } = useSelector((state) => state.metamask);
	const location = useLocation();
	const navigate = useNavigate();

	useEffect(() => {
		if (isLoggedIn) {
			if (location.pathname.match('/casino/play-game')) {
				navigate(ROUTE_PATHS.CASINO, { replace: true });
				dispatch(getTournamentTransactionsDetails());
			} else if (location.pathname?.match('/verify')) {
				navigate(ROUTE_PATHS.HOME, { replace: true });
			} else {
				navigate('/');
			}
			dispatch(setUserLoginPopup(false));
			dispatch(getUserInfoStart());
			// initialize();
		}
	}, [isLoggedIn]);

	// const OnLoginError = (error) => {
	// 	if (error && error[0] && error[0]?.description === 'otp required') {
	// 		dispatch(setUserLoginPopup(false));
	// 		dispatch(showLoginOtpHandle(true));
	// 	}
	// };

	const handleLoginSubmit = async ({ email, password }) => {
		dispatch(
			loginStart({
				userNameOrEmail: email,
				password: Buffer.from(password).toString('base64'),
				navigate,
			})
		);
	};

	useEffect(() => {
		const { body } = document;
		body?.classList.add('overflowHidden');

		return () => {
			body?.classList.remove('overflowHidden');
		};
	}, []);

	// const handleLoginMetamask = async () => {
	// 	if (typeof window.ethereum === 'undefined') {
	// 		console.log(' MetaMask is not installed!');

	// 		window.open(
	// 			'https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en',
	// 			'_blank'
	// 		);
	// 	} else {
	// 		const accounts = await getMetamaskAccounts();
	// 		if (!accounts?.length) {
	// 			openErrorToaster({
	// 				message: t('metamaskAccountNotFound'),
	// 			});
	// 			return null;
	// 		}
	// 		dispatch(
	// 			userMetamaskLogin({
	// 				accountValue: accounts[0],
	// 				// onLoginSuccess,
	// 				OnLoginError,
	// 			})
	// 		);
	// 	}
	// 	return null;
	// };

	const handleForgetPassword = () => {
		modalCloseHandler();
		navigate(ROUTE_PATHS.SEND_RESET_LINK);
	};

	const handleLoginMetamask = () => {
		dispatch(metamaskLoginStart());
	};

	const handleLoginPhantom = () => {
		dispatch(phantomLoginStart());
	};

	return (
		<div
			className="modal fade show "
			style={{ display: 'block' }}
			id="login_modal"
		>
			<div className="modal-dialog modal-dialog-centered modal-lg">
				<div
					role="presentation"
					className="modal-content login-modal"
					onClick={(e) => e.stopPropagation()}
				>
					<div className="modal-body p-0">
						<div className="row px-2">
							<Tooltip
								placement="bottomRight"
								trigger={['hover']}
								overlayStyle={{ fontSize: '0.7rem', zIndex: 9999 }}
								overlay={<span>{t('close')}</span>}
								showArrow={false}
							>
								<button
									type="button"
									onClick={modalCloseHandler}
									className="btn-close"
									data-bs-dismiss="modal"
									aria-label="Close"
									style={{
										background: 'none',
										filter: 'none',
										top: '10px',
										right: '10px',
									}}
								>
									<Close style={{ color: '#1A1D29' }} />
								</button>
							</Tooltip>
							<div className="col-lg-6 col-12">
								<div className="auth-form-wrap">
									<div className="auth-logo">
										<img
											className="brand-logo-size"
											style={{ maxHeight: '45px', maxWidth: 'auto' }}
											src={
												settingData?.siteInformation?.logo
													? settingData.siteInformation.logo
													: '/images/betskilogo.png' // logo here
											}
											alt="Brand Logo"
										/>
									</div>
									<div className="register-wrap">
										<Formik
											enableReinitialize
											initialValues={{ email: '', password: '' }}
											validationSchema={userLoginSchema(t)}
											onSubmit={({ email, password }) =>
												handleLoginSubmit({ email, password })
											}
										>
											{({ values, handleChange, handleSubmit, handleBlur }) => (
												<Form autoComplete="off">
													<div className="mb-2 form-group">
														<InputField
															type="text"
															placeholder={t('emailPlaceholder')}
															className="form-control shadow-none"
															name="email"
															value={values.email}
															onChange={handleChange}
															onBlur={handleBlur}
															maxLength={50}
															haslabel="yes"
															required
															labeltext={t('Username or Email')}
														/>
														<ErrorMessage
															component="div"
															name="email"
															className="error-message"
														/>
													</div>
													<div className="mb-2 form-group">
														<InputField
															type="password"
															placeholder="********"
															className="form-control shadow-none"
															name="password"
															value={values.password}
															onChange={handleChange}
															onBlur={handleBlur}
															maxLength={50}
															haslabel="yes"
															required
															labeltext={t('profilePassword')}
														/>
														<ErrorMessage
															component="div"
															name="password"
															className="error-message"
														/>
													</div>
													<div className="auth-btn-wrap ">
														<Button
															type="submit"
															disabled={loading || metamaskLoading || phantomLoading}
															className="btn btn-secondary text-uppercase w-100"
															onSubmit={handleSubmit}
															buttonlabel={
																loading ? (
																	<Loader
																		variant={LOADER_HANDLER_TYPES.submit}
																	/>
																) : (
																	<span>{t('signIn')}</span>
																)
															}
														/>
													</div>
													<div className="text-center text-light">
														<span>Or</span>
													</div>
													<div className="auth-btn-wrap">
														<Button
															type="button"
															disabled={loading || metamaskLoading || phantomLoading}
															className="btn btn-secondary text-uppercase w-100"
															onClick={handleLoginMetamask}
															buttonlabel={
																metamaskLoading ? (
																	<Loader
																		variant={LOADER_HANDLER_TYPES.submit}
																	/>
																) : (
																	<span>Sign In With Metamask</span>
																)
															}
														/>
													</div>
													<div className="text-center text-light">
														<span>Or</span>
													</div>
													<div className="auth-btn-wrap">
														<Button
															type="button"
															disabled={loading || metamaskLoading}
															className="btn btn-secondary text-uppercase w-100"
															onClick={handleLoginPhantom}
															buttonlabel={
																phantomLoading ? (
																	<Loader
																		variant={LOADER_HANDLER_TYPES.submit}
																	/>
																) : (
																	<span>Sign In With Phantom</span>
																)
															}
														/>
													</div>
													<Button
														type="button"
														className="forget-password"
														onClick={handleForgetPassword}
													>
														FORGOT PASSWORD?
													</Button>
													{/* <Divider
                            style={{ color: 'white' }}
                            orientation="vertical"
                            flexItem
                          /> */}
													{/* <------------------(Metamask functions and button is commented )--------MEtaMask--Login Start-------------------> */}
													{/* <div className="auth-btn-wrap mt-4">
														<Button
															type="button"
															disabled={loginMetamaskLoading}
															className="btn btn-secondary text-uppercase w-100"
															onClick={() => {
																handleLoginMetamask();
															}}
															buttonlabel={
																loginMetamaskLoading ? (
																	<Loader
																		variant={LOADER_HANDLER_TYPES.submit}
																	/>
																) : (
																	<>
																		<img
																			style={{ width: '30px', height: '30p' }}
																			src={metamaskIcon}
																			alt="metamask"
																		/>
																		<span style={{ marginLeft: '15px' }}>
																			{t('SignInMetamask')}
																		</span>
																	</>
																)
															}
														/>
														<hr />
													</div> */}
													{/* <--------------------------------------------MEtaMask--Login Ends---------------------------------------------------------> */}
													{/* <--------------------------------------------MEtaMask--Login Ends---------------------------------------------------------> */}

													{/* <--------------------------------------------MEtaMask--Login Ends---------------------------------------------------------> */}
												</Form>
											)}
										</Formik>
									</div>
								</div>
							</div>

							<div className="col-lg-6 col-12 p-0 d-none d-lg-block">
								<div className="auth-img">
									<img src="/images/loginImage.jpg" alt="auth" />
									<div className="auth-instruction-text">
										<p style={{ color: '#ffe81a' }}>{t('usersConsent')}</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
export default Login;
