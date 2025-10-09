import React from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import FeatureCard from './components/FeatureCard';
import featuresContent from './constant';
import FeaturesWrapper from './style';

const FeaturesSection = () => {
  const { t } = useTranslation();

  return (
    <FeaturesWrapper className="features-wrapper">
      <Box className="features-section">
        <Box className="features-wrap">
          <Box className="features-cards-grid">
            {featuresContent(t).map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </Box>
        </Box>
      </Box>
    </FeaturesWrapper>
  );
};

export default FeaturesSection;
