import React from 'react';
import { Box } from '@mui/material';
import FeatureCard from './components/FeatureCard';
import featuresContent from './constant';
import FeaturesWrapper from './style';

const FeaturesSection = () => {
  console.log();

  return (
    <FeaturesWrapper className="features-wrapper">
      <Box className="features-section">
        <Box className="features-wrap">
          <Box className="features-cards-grid">
            {featuresContent.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </Box>
        </Box>
      </Box>
    </FeaturesWrapper>
  );
};

export default FeaturesSection;
