import React from 'react';
import CustomProviderCard from '../../../Common_UI/CustomProviderCard';
import ProviderIcon from '../../../../assets/icons/Provider';

const imgPath = '/assets/images/stock-images/';

const providersSliderCards = [
  {
    id: 1,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-01.webp`} />,
  },
  {
    id: 2,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-02.webp`} />,
  },
  {
    id: 3,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-03.webp`} />,
  },
  {
    id: 4,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-04.webp`} />,
  },
  {
    id: 5,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-05.webp`} />,
  },
  {
    id: 6,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-06.webp`} />,
  },
  {
    id: 7,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-07.webp`} />,
  },
  {
    id: 8,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-01.webp`} />,
  },
  {
    id: 9,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-02.webp`} />,
  },
  {
    id: 10,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-03.webp`} />,
  },
  {
    id: 11,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-04.webp`} />,
  },
  {
    id: 12,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-05.webp`} />,
  },
  {
    id: 13,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-06.webp`} />,
  },
  {
    id: 14,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-07.webp`} />,
  },
];

const providersSliderTextContent = {
  headingIcon: <ProviderIcon />,
  headingText: 'Provider',
  viewAllBtnText: 'View All',
  providersSlider: providersSliderCards,
};

export default providersSliderTextContent;
