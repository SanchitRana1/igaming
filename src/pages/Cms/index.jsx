import React, { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import Parser from 'html-react-parser';
import { getAllCmsSiteData } from 'redux-thunk/thunk/gameSetting';

const Cms = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { cmsSiteData } = useSelector((state) => state?.gameSetting);
	const { cmsId } = useParams();

	useEffect(() => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
		dispatch(getAllCmsSiteData());
	}, [cmsId]);


	
	// eslint-disable-next-line eqeqeq
	const cmsPageData = cmsSiteData?.filter((item) => item.slug == cmsId) || [];

	if (!cmsPageData?.length) navigate('/cms-page-not-found');

	return (
		<div className="container">{Parser(cmsPageData[0]?.content?.EN || '')}</div>
	);
};

export default Cms;
