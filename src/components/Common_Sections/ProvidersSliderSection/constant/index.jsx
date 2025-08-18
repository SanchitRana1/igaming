import React from 'react';
import CustomProviderCard from '../../../Common_UI/CustomProviderCard';
import ProviderIcon from '../../../../assets/icons/Provider';

const imgPath = '/assets/images/stock-images/';
const logoCount = [1, 2, 3, 4, 5, 6, 7, 8];

const providersSliderCards = Array.from({ length: 16 }, (_, i) => {
  const logoNum = logoCount[i % logoCount.length];
  return {
    id: i + 1,
    providerCardContent: (
      <CustomProviderCard providerImgSrc={`${imgPath}new-providers-logo-0${logoNum}.webp`} betskiLogo={logoNum === 8} />
    ),
  };
});

const providersSliderTextContent = {
  headingIcon: <ProviderIcon />,
  headingText: 'Provider',
  viewAllBtnText: 'View All',
  providersSlider: providersSliderCards,
};

export default providersSliderTextContent;
