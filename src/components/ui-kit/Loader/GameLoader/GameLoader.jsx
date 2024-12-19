/* eslint-disable import/extensions */
import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
// import Lottie from 'lottie-react';
// import ARC_LOGO from '../../Icons/ARC_Logo';

const GameLoader = () => (
	<div className="loader-parent">
		<div className="full-body-loader">
			{/* <Lottie animationData={ARC_LOGO} loop style={{ width: '25%' }} /> */}
			{/* logo here */}
			<img src="/images/betskilogo.png" alt="ContentLoaderIcon" style={{maxHeight:'45px', maxWidth:'auto'}} />
			<span>LOADING...</span>
		</div>
	</div>
);

export default GameLoader;
