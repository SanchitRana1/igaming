import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import FeatureCardWrapper from './style';

const FeatureCard = ({ titleText, paraText, btnText, cardImg, className }) => {
  console.log();

  return (
    <FeatureCardWrapper className={`feature-card ${className}`}>
      <Box className="text-wrap">
        <Box className="text-box">
          {titleText && (
            <Typography variant="h6" className="title-text">
              {titleText}
            </Typography>
          )}
          {paraText && (
            <Typography variant="body1" className="para-text">
              {paraText}
            </Typography>
          )}
        </Box>

        {btnText && <CustomButton buttonType="outlineButton">{btnText}</CustomButton>}
      </Box>

      {cardImg && (
        <Box className="img-box">
          <img src={cardImg} alt={titleText || 'Feature Image'} />
        </Box>
      )}
    </FeatureCardWrapper>
  );
};

export default FeatureCard;
