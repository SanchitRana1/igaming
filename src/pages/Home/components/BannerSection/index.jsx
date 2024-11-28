/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-nested-ternary */
import React, { useEffect, useState } from 'react';
import { PropTypes } from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTE_PATHS } from 'constants/index';
import { Skeleton } from '@mui/material';
import Slider from 'react-slick';
import {
	KeyboardArrowLeft,
	KeyboardArrowRight,
} from '@mui/icons-material/index';
import { isMobile } from 'react-device-detect';
import { Grid } from '@mui/material/index';
// import banner from '../../../../assets/images/Banner1.png';
import { getHomeBannerStart } from '../../../../redux-saga/redux/banners/index';
// import homeBanner from '../../../../assets/images/banner-two.jpg';
import { setShowUserSignupPopup } from '../../../../redux-saga/redux/signup/index';
import useStyles from './BannerHome.styles';
// import LiveWins from '../LiveWins/index';
// import SocialLinks from 'pages/Login/components/SocialLinks/index'

const SampleNextArrow = (props) => {
	const { className, style, onClick, icon, currentSlide, slideCount } = props;

	return currentSlide + 1 === slideCount ? null : (
		<div className={className} style={{ ...style }} onClick={onClick}>
			{icon}
		</div>
	);
};

const SamplePrevArrow = (props) => {
	const { className, style, onClick, icon, currentSlide } = props;
	return currentSlide === 0 ? null : (
		<div className={className} style={{ ...style }} onClick={onClick}>
			{icon}
		</div>
	);
};

const BannerSection = ({ bannerLogo }) => {
	const classes = useStyles();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();
	// const { settingData } = useSelector((state) => state.general);
	const { isLoggedIn } = useSelector(
		(state) => state?.sportbook?.authentication
	);
	const { homeBanners: banners, homeBannersLoading } = useSelector(
		(state) => state.sportbook.banner
	);
	const [imageLoaded, setImageLoaded] = useState(false);

	useEffect(() => {
		dispatch(getHomeBannerStart({ pageType: 0 }));
	}, []);
	const registerHandler = () =>
		isLoggedIn
			? navigate(ROUTE_PATHS.CASINO)
			: dispatch(setShowUserSignupPopup(true));

	const settings = {
		lazyLoad: false,
		infinite: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		// autoplay: true,
		autoplaySpeed: 2000,
		nextArrow: (
			<SampleNextArrow icon={<KeyboardArrowRight style={{ fill: '#fff' }} />} />
		),
		prevArrow: (
			<SamplePrevArrow icon={<KeyboardArrowLeft style={{ fill: '#fff' }} />} />
		),
		responsive: [
			{
				breakpoint: 1900,
				settings: {
					slidesToShow: 1,
					infinite: false,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 1500,
				settings: {
					slidesToShow: 1,
					infinite: false,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 1200,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: false,
				},
			},
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: false,
				},
			},
			{
				breakpoint: 900,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: false,
				},
			},
			{
				breakpoint: 768,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: false,
				},
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: false,
				},
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					autoplay: false,
					infinite: false,
				},
			},
		],
	};

	return (
		<>
			{/* <LiveWins /> */}
			<Grid className={`${classes.sportsBanner}`}>
				{!homeBannersLoading && !imageLoaded && (
					<Skeleton variant="rectangular" className={classes.sliderSkeleton} >

            	{ !isMobile ? <img
							src="/images/homeBannerDemo.webp"
							style={{ opacity: '0' }}
						/> :
						<img
							src="/images/MobileBanner.webp"
							style={{ opacity: '0' }}
						/>}
          </Skeleton>
				)}

				{homeBannersLoading && !imageLoaded && (
					<Skeleton variant="rectangular" className={classes.sliderSkeleton}>

						{ !isMobile ? <img
							src="/images/homeBannerDemo.webp"
							style={{ opacity: '0' }}
						/> :
						<img
							src="/images/MobileBanner.webp"
							style={{ opacity: '0' }}
						/>}
					</Skeleton>
				)}

				{!!banners?.length && (
					<Slider className={`${!imageLoaded && classes.imagLoadHeight}`} {...settings}>
						{banners?.map((banner) =>
							!isMobile ? (
								<div
									key={banner?.image_url}
									onClick={() =>
										banner.redirect_url && window.open(banner.redirect_url)
									}
								>
									<img
										src={banner?.image_url}
										alt=""
										style={{ display: imageLoaded ? 'block' : 'none' }}
										onLoad={() => setImageLoaded(true)}
									/>
								</div>
							) : (
								<div>
									<img
										src={banner?.mobile_image_url}
										alt=""
										style={{ display: imageLoaded ? 'block' : 'none' }}
										onLoad={() => setImageLoaded(true)}
									/>
								</div>
							)
						)}
					</Slider>
				)}
			</Grid>
		</>
	);
};
BannerSection.propTypes = {
	bannerLogo: PropTypes.shape({
		alt: PropTypes.string,
		src: PropTypes.string,
	}).isRequired,
};
export default React.memo(BannerSection);
