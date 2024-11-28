import React from 'react';
import { useTranslation } from 'react-i18next';
import { FeaturedMatchesContainer } from './style';

const FeaturedMatches = () => {
	const { t } = useTranslation();
	return (
		<FeaturedMatchesContainer>{t('countryTopBar')}</FeaturedMatchesContainer>
	);
};

export default FeaturedMatches;
