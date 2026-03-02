import React from 'react';
import CustomProviderCard from '../../../Common_UI/CustomProviderCard';
import ProviderIcon from '../../../../assets/icons/Provider';
import { translateLanguage } from '../../../../translation';

const imgPath = '/assets/images/svg-images/';

export const PROVIDERS_LIST = [
  { id: 1, img: `${imgPath}new-providers-logo-1.svg`, providerName: 'betskiOriginals', title: 'Betski Originals' },
  { id: 2, img: `${imgPath}new-providers-logo-2.svg`, providerName: 'evolution', title: 'Evolution' },
  { id: 3, img: `${imgPath}new-providers-logo-3.svg`, providerName: 'pragmatic-play', title: 'Pragmatic Play' },
  { id: 4, img: `${imgPath}new-providers-logo-4.svg`, providerName: 'bgaming', title: 'BGaming' },
  { id: 5, img: `${imgPath}new-providers-logo-5.svg`, providerName: 'hacksaw', title: 'Hacksaw Gaming' },
  { id: 6, img: `${imgPath}new-providers-logo-6.svg`, providerName: 'no-limit', title: 'No Limit City' },
  { id: 7, img: `${imgPath}new-providers-logo-7.svg`, providerName: 'playtech', title: 'Playtech' },
  { id: 8, img: `${imgPath}new-providers-logo-8.svg`, providerName: 'inout', title: 'In Out' },
  { id: 9, img: `${imgPath}new-providers-logo-9.svg`, providerName: 'habanero', title: 'Habanero' },
  { id: 10, img: `${imgPath}new-providers-logo-10.svg`, providerName: 'play-n-go', title: 'Play n Go' },
  { id: 11, img: `${imgPath}new-providers-logo-11.svg`, providerName: 'endorphina', title: 'Endorphina' },
  { id: 12, img: `${imgPath}new-providers-logo-12.svg`, providerName: 'spribe', title: 'Spribe' },
  { id: 13, img: `${imgPath}new-providers-logo-13.svg`, providerName: 'octoplay', title: 'Octoplay' },
  { id: 14, img: `${imgPath}new-providers-logo-14.svg`, providerName: 'thunderkick', title: 'Thunderkick' },
];

const providersSliderCards = Array.from({ length: 28 }, (_, i) => {
  const provider = PROVIDERS_LIST[i % PROVIDERS_LIST.length];
  return {
    id: i + 1,
    providerCardContent: <CustomProviderCard providerImgSrc={provider.img} providerName={provider.providerName} />,
  };
});

const providersSliderTextContent = {
  headingIcon: <ProviderIcon />,
  headingText: 'provider',
  viewAllBtnText: translateLanguage('viewAll'),
  providersSlider: providersSliderCards,
};

export default providersSliderTextContent;
