import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { getLoyaltyDetails } from 'redux-thunk/thunk/user.thunk';

const useLoyalty = () => {
	const dispatch = useDispatch();
	// const { selectedLanguageCode } = useSelector(state => state?.login)
	const { languageData } = useSelector((state) => state.language);
	const { loyaltyData } = useSelector((state) => state.user);
	const loyaltyDetails = loyaltyData?.loyaltyDetails;
	const [selectedLanguageCode] = useState('EN');

	useEffect(() => {
		dispatch(getLoyaltyDetails());
		window.scrollTo(0, 0);
	}, []);

	return {
		languageData,
		loyaltyDetails,
		selectedLanguageCode,
	};
};

export default useLoyalty;
