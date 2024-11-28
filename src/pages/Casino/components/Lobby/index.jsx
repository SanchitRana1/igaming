import React, { useMemo } from 'react';
import CasinoGamesListing from './Components/CasinoGamesListing/index';
import '../../casino.scss';

const Lobby = () => {
	const categoryCount = 5;
	const homeCasinoSettings = useMemo(
		() => ({
			initialSlide: 0,
			dots: false,
			infinite: false,
			arrows: true,
			speed: 600,
			autoplay: false,
			slidesToShow: 7,
			slidesToScroll: 4,

			responsive: [
				{
					breakpoint: 1025,
					settings: {
						slidesToShow: 5,
						slidesToScroll: 4,
					},
				},
				{
					breakpoint: 769,
					settings: {
						slidesToShow: 5,
						slidesToScroll: 3,
					},
				},
				{
					breakpoint: 480,
					settings: {
						slidesToShow: 3,
						slidesToScroll: 3,
					},
				},
			],
		}),
		[]
	);

	return (
		<CasinoGamesListing
			homeCasinoSettings={homeCasinoSettings}
			categoryCount={categoryCount}
		/>
	);
};

export default Lobby;
