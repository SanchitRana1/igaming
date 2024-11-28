import MainLoader from 'components/ui-kit/Loader/MainLoader/index';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { verifyEmailStart } from '../../redux-saga/redux/userProfile/index';

const VerifyEmail = () => {
	const [loading, setLoading] = useState(true);
	const [countdown, setCountdown] = useState(3);

	const dispatch = useDispatch();
	const { search } = useLocation();
	const navigate = useNavigate();
	const searchParams = new URLSearchParams(search);
	const token = searchParams.get('token');
	useEffect(() => {
		const timeoutId = setTimeout(() => {
			navigate('/');
		}, countdown * 1000);

		const intervalId = setInterval(() => {
			setCountdown((prevCountdown) => prevCountdown - 1);
		}, 1000);
		return () => {
			clearTimeout(timeoutId);
			clearInterval(intervalId);
		};
	}, [countdown]);
	// const emailVerified = useSelector(
	//     (state) => state.user?.user?.user?.emailVerified
	// );
	// if (emailVerified) {
	//     hisory.push('/');
	// }

	useEffect(() => {
		if (token) {
			setLoading(false);
			dispatch(verifyEmailStart({"token":token}))
		}
	}, [token]);
	return (
		<div>
			{loading ? (
				<MainLoader />
			) : (
				<main className="main-section my-profile-page container-fluid">
					<div className="custom-container">
						<div className="container">
							<section className="about-us-section">
								<h5 className="section-heading text-center">
									Email Verified, Redirecting to the Home Page in {countdown}{' '}
									seconds...
								</h5>
							</section>
						</div>
					</div>
				</main>
			)}
		</div>
	);
};

export default VerifyEmail;
