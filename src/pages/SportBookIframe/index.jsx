import React, { useEffect, useState } from 'react';

import { Grid } from '@mui/material';
import config from 'config/app.config';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { useSelector } from 'react-redux';

const SportIframe = () => {
	const navigate = useNavigate();
	const user = useSelector((state) => state?.user?.user?.user);
	const [iframeLoaded, setIframeLoaded] = useState(false);
	const { isLoggedIn} = useSelector((state) => state?.sportbook?.authentication)

	// const handleIframeLoad = () => () => {
	//   console.log("loaded");
	//   setIframeLoaded(true);
	//   };
	const loginHandler = () => {
		navigate('/login');
	};
	useEffect(() => {
		if (!window?.sbIframe) {
			const script = document.createElement('script');
			script.src = config?.SPORTBOOK_SCRIPT_URL;
			script.onload = () => {
				setIframeLoaded(true);
			};
			document.body.appendChild(script);
		} else {
			setIframeLoaded(true);
		}
	}, []);
	useEffect(() => {
		if (window?.sbIframe && iframeLoaded) {
			if (isLoggedIn && user?.id && window?.sbIframe?.isIntialized()) {
				window?.sbIframe?.onLogin(user?.id);
			}
			if (!window?.sbIframe?.isIntialized()) {
				window?.sbIframe?.initialize({
					iframeId: config.SPORTBOOK_IFRAMEID,
					targetElementId: 'sbIframeTargetElement',
					operatorUserId: user?.id || '',
					parentDomain: window?.location?.origin,
					currency: 'USD',
					loginHandler,
				});
			}
		}
	}, [iframeLoaded, user?.id]);
	return <Grid width="100%" height="100%" id="sbIframeTargetElement" />;
};

export default SportIframe;
