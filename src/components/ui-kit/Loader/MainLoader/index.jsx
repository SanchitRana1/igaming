import React from 'react';

const MainLoader = () => (
	<div className="loader-parent">
		<div className="full-body-loader">
			{/* <ContentLoaderIcon /> */}
			{/* logo here */}
			<img src="/images/betskilogo.png" alt="ContentLoaderIcon" 
			// style={{maxHeight:'45px', maxWidth:'auto'}} 
			/>
			<span>LOADING...</span>
		</div>
	</div>
);

export default MainLoader;
