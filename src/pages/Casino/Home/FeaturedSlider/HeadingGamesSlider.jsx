import React from 'react';
import { Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { HeadingFeaturedSliderWrapper } from './style';

const HeadingFeaturedSlider = ({ headingNameKey = '', headingName }) => {
  const { t } = useTranslation();
  return (
    <HeadingFeaturedSliderWrapper>
      <Typography variant="h2">{t(headingNameKey) || headingName}</Typography>
      <Typography variant="button" className="text-btn">
        &nbsp;
      </Typography>
    </HeadingFeaturedSliderWrapper>
  );
};
export default HeadingFeaturedSlider;
