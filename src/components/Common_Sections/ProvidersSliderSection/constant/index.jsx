import React from 'react';
import CustomProviderCard from '../../../Common_UI/CustomProviderCard';
import ProviderIcon from '../../../../assets/icons/Provider';

const imgPath = '/assets/images/svg-images/';
const logoCount = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

const providersSliderCards = Array.from({ length: 28 }, (_, i) => {
  const logoNum = logoCount[i % logoCount.length];
  return {
    id: i + 1,
    providerCardContent: (
      <CustomProviderCard providerImgSrc={`${imgPath}new-providers-logo-${logoNum}.svg`} betskiLogo={logoNum === 1} />
    ),
  };
});

const providersSliderTextContent = {
  headingIcon: <ProviderIcon />,
  headingText: 'provider',
  viewAllBtnText: 'View All',
  providersSlider: providersSliderCards,
};

export default providersSliderTextContent;
