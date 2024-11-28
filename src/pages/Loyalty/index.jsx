/* eslint-disable func-names */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useState } from 'react';
import { ROUTE_PATHS } from 'constants/index';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
// import { useNavigate } from "react-router-dom"
import { useLocation } from 'react-router-dom';
import Slider from 'react-slick';
import { Grid, Button } from '@mui/material';
import { getLoyaltyLevel } from 'redux-thunk/thunk/bonus.thunk';
import { LoyaltyContainer } from './LoyaltyBonus.style';
import './loyaltybonus.scss';

const LoyaltyBonus = () => {
	const dispatch = useDispatch();
	// const navigate = useNavigate()
	const { t } = useTranslation();
	const { pathname } = useLocation();
	const data = useSelector((state) => state?.bonus);
	const loyaltyLevel = data?.loyaltyLevel?.loyaltyLevel;
	const { settingData } = useSelector((state) => state?.general);
	const settings = settingData?.settings;
	const bannerUrl = settings?.find((row) => row.key === 'BANNER').value;
	const [showMoreLevels, setShowMoreLevels] = useState(false);
	if (document.getElementById('loyaltyBannerBtn')) {
		document.getElementById('loyaltyBannerBtn').onclick = function () {
			// const href = document
			// 	.getElementById('loyaltyBannerBtn')
			// 	?.getAttribute('href');
			// e?.preventDefault();
			// navigate(href?.split(`${window?.location?.origin}`)?.[1])
		};
	}

	useEffect(() => {
		dispatch(getLoyaltyLevel());
	}, []);

	const progression = {
		display: 'flex',
		dots: false,
		infinite: false,
		speed: 500,
		slidesToShow: 3,
		slidesToScroll: 3,
		initialSlide: 0,
		prevArrow: (
			<Button>
				<img src="assets/images/common/slider-arrow-left.svg" alt="img" />
			</Button>
		),
		nextArrow: (
			<Button>
				<img src="assets/images/common/slider-arrow-right.svg" alt="img" />
			</Button>
		),
		responsive: [
			{
				breakpoint: 1200,
				settings: {
					slidesToShow: 3,
					slidesToScroll: 3,
				},
			},
			{
				breakpoint: 992,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,
				},
			},
			{
				breakpoint: 768,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,
				},
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	};

	return (
		<div
			className={`tab-pane fade ${
				pathname === ROUTE_PATHS.LOYALTY_BONUS_PAGE ? 'show active' : ''
			}`}
			id="v-pills-loyalty-bonus-page"
			role="tabpanel"
			aria-labelledby="v-pills-loyalty-bonus-page-tab"
		>
			<LoyaltyContainer className="loyaltyContainer">
				<section className="wrapper-content">
					<section className="tab-section d-none">
						<div className="wrapper">
							<Grid container spacing={2} className="mx-0">
								<Grid
									item
									xs={12}
									className="min-vh-100 px-0 loyalty-bonus-container"
								>
									<div className="loyalty-container" />
								</Grid>
							</Grid>
						</div>
					</section>
					<section className="loyalty-banner-section">
						<div className="loyalty-banner-container">
							<div className="loyalty-banner-wrap">
								<div className="row justify-content-center">
									<div className="col-md-7">
										<div className="text-box">
											<h2 className="text-1">{t('loyaltyBannerHeading')}</h2>
											<h1 className="text-2">{t('loyaltyBannerDesc')}</h1>
											<button
												type="button"
												className="btn btn-primary custom-btn"
											>
												{t('loyaltyBannerBtn')}
											</button>
										</div>
									</div>
									<div className="col-md-5 col-8">
										<div className="text-box">
											<img
												src={
													bannerUrl?.loyaltyBanner
														? bannerUrl?.loyaltyBanner
														: '' // Add optional image
												}
												className="img-fluid d-block mx-auto w-50"
												alt="Banner"
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section className="reward-section">
						<div className="section-heading-container">
							<h1 className="section-heading">{t('loyaltyHeadingOne')}</h1>
							<p className="section-pera-text">{t('loyaltyHeadingOneDesc')}!</p>
						</div>

						<div className="reward-container">
							<div className="row justify-content-center">
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/image-1.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadOne')}</h6>
											<p className="pera-text">{t('loyaltySubHeadOneDesc')}.</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/reward-2.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadTwo')}</h6>
											<p className="pera-text">{t('loyaltySubHeadTwoDesc')}.</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/reward-3.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadThree')}</h6>
											<p className="pera-text">
												{t('loyaltySubHeadThreeDesc')}.
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section className="testimonial-section">
						<div className="section-heading-container">
							<h1 className="section-heading">Our Testimonial</h1>
						</div>

						<div className="testimonial-container">
							<div className="content-box">
								<div className="text-box">
									<h6 className="text-1">{t('loyaltyTestimonialHeadOne')}…</h6>
									<h5 className="text-2">{t('loyaltyTestimonialHeadTwo')}!</h5>
									<p className="pera-text">{t('loyaltyTestimonialDesc')}!</p>
								</div>
							</div>
						</div>
					</section>

					<section className="progression-section">
						<div className="section-heading-container">
							<h1 className="section-heading">{t('loyaltyHeadingOne')}</h1>
						</div>

						<div className="progression-container">
							<Slider {...progression}>
								{loyaltyLevel?.map((item) => (
									<div
										className="progression-box"
										key={`loyalty-bonus-listing ${item}`}
									>
										<div className="header-box">
											<h6 className="header-text-1">
												{item?.endPoint} {t('loyaltyPoints')}
											</h6>
											<h2 className="header-text-2">
												{t('headerLevel')} {item?.level}
											</h2>
										</div>

										<div className="body-box">
											<div className="text-box">
												<h6 className="body-text-1">{t('loyaltyCashback')}:</h6>
												<h2 className="body-text-2">
													{Math.floor(item?.cashback_multiplier * 100)}%
												</h2>
												<div className="progress">
													<div
														className="progress-bar"
														style={{
															width: `${Math.floor(
																item?.cashback_multiplier * 100
															)}%`,
														}}
													/>
												</div>
											</div>
										</div>
									</div>
								))}
							</Slider>
							<div className="btn-box">
								<button
									type="button"
									className="btn btn-primary"
									// onClick={() => <></>}
								>
									{t('loyaltyBannerBtn')}
								</button>
							</div>
						</div>
					</section>

					<section className="reward-section">
						<div className="section-heading-container">
							<h1 className="section-heading">{t('loyaltyHeadingTwo')}</h1>
							<p className="section-pera-text">{t('loyaltyHeadingTwoDesc')}!</p>
						</div>

						<div className="reward-container">
							<div className="row justify-content-center">
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-1.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadFour')}</h6>
											<p className="pera-text">
												{t('loyaltySubHeadFourDesc')}.
											</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-2.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadFive')}</h6>
											<p className="pera-text">
												{t('loyaltySubHeadFiveDesc')}.
											</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-3.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadSix')}</h6>
											<p className="pera-text">{t('loyaltySubHeadSixDesc')}!</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-4.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadSeven')}</h6>
											<p className="pera-text">
												{t('loyaltySubHeadSevenDesc')}!
											</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-5.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadEight')}</h6>
											<p className="pera-text">
												{t('loyaltySubHeadEightDesc')}!
											</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-6.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadNine')}</h6>
											<p className="pera-text">
												{t('loyaltySubHeadNineDesc')}!
											</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-7.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">{t('loyaltySubHeadTen')}</h6>
											<p className="pera-text">{t('loyaltySubHeadTenDesc')}!</p>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-8">
									<div className="content-box">
										<div className="img-box">
											<img
												src="assets/images/Loyalty-images/loyalty-img-8.png"
												alt="Reward Icon"
											/>
										</div>
										<div className="text-box">
											<h6 className="title-text">
												{t('loyaltySubHeadEleven')}
											</h6>
											<p className="pera-text">
												{t('loyaltySubHeadElevenDesc')}!
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section className="reward-overview-section">
						<div className="section-heading-container">
							<h1 className="section-heading">{t('loyaltyTableHeading')}?</h1>
							<p className="section-pera-text">{t('loyaltyTableHeading')}!</p>
						</div>

						<div className="reward-overview-container">
							<div className="table-box table-responsive">
								<table>
									<thead>
										<tr>
											<th scope="col" className="text-center text-capitalize ">
												{t('loyaltyTableHeaderOne')}
											</th>
											<th scope="col" className="text-center">
												{t('loyaltyTableHeaderTwo')}
											</th>
											<th scope="col" className="text-center">{`${t(
												'loyaltyTableHeaderThree'
											)} %`}</th>
										</tr>
									</thead>
									<tbody>
										{loyaltyLevel?.map(
											(item, i) =>
												(i < 5 || showMoreLevels) && (
													<tr key={`loyalty-level-listing ${item}`}>
														<td className="text-center">{item?.level}</td>
														<td className="text-center">
															{item?.startPoint} - {item?.endPoint}
														</td>
														<td className="text-center">
															{Math.floor(item?.cashback_multiplier * 100)}%
														</td>
													</tr>
												)
										)}
									</tbody>
								</table>
							</div>
							{loyaltyLevel?.length > 5 && (
								<div className="btn-box">
									<button
										type="button"
										onClick={() => setShowMoreLevels((current) => !current)}
										className="btn btn-primary"
									>
										{showMoreLevels ? 'Show less' : t('promReadMore')}
									</button>
								</div>
							)}
						</div>
					</section>
				</section>
			</LoyaltyContainer>
		</div>
	);
};

export default LoyaltyBonus;
