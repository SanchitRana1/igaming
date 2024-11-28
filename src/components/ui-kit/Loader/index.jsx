/* eslint-disable react/prop-types */
import React, { memo, useEffect } from 'react';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import { isMobile } from 'react-device-detect';
// import { ContentLoaderIcon } from '../Icons/iconComponents/ContentLoaderIcon';

const Loader = ({setIsVerification = ()=>{} , variant, ...props }) => {

useEffect(()=>{
	setIsVerification(false)
},[])



	switch (variant) {
    case LOADER_HANDLER_TYPES.verification: 
	return (<>
	</>);
		case LOADER_HANDLER_TYPES.content:
			return (
				<div
   className ={`${isMobile ? "d-flex justify-content-center justify-content-sm-center align-items-center mt-2 mb-2" : "d-flex justify-content-center justify-content-sm-center align-items-center mt-2 mb-2"}`}
    style={props.style}
>
					<img src="\images\z50logo.png" width={100} height={100} alt="ContentLoaderIcon" />
					{/* <div className='spinner-border text-light mt-2 mb-2' role='status' /> */}
				</div>
			);
		case LOADER_HANDLER_TYPES.page:
			return (
				<div
					className="d-flex justify-content-center mt-2 mb-2"
				>
					<img src="\images\z50logo.png" width={100} height={100} alt="ContentLoaderIcon" />
				</div>
			);
		case LOADER_HANDLER_TYPES.table:
			return (
				<span
					className="spinner-border spinner-border-sm text-dark"
					role="status"
					aria-hidden="true"
				/>
			);

		case LOADER_HANDLER_TYPES.submit:
			return (
				<span
					className="spinner-border spinner-border-sm text-dark"
					role="status"
					aria-hidden="true"
				/>
			);

		default:
			return (
				<div
					className="d-flex justify-content-center spinner-border show-loader"
					role="status"
				/>
			);
	}
};

export default memo(Loader);
