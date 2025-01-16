import React from 'react';
import { useTranslation } from 'react-i18next';
import { Typography } from '@mui/material';
import { HeadingFeaturedSliderWrapper } from '../Home/FeaturedSlider/style';

const HeadingProvidersSlider = ({ headingNameKey = '', headingName }) => {
  const { t } = useTranslation();

  return (
    <HeadingFeaturedSliderWrapper>
      <Typography variant="h2">{t(headingNameKey) || headingName}</Typography>
      {/* <Typography variant="button" className="text-btn">
        See All
      </Typography> */}
    </HeadingFeaturedSliderWrapper>
  );
};

export default HeadingProvidersSlider;
