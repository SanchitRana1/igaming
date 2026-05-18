import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import FeatureCardWrapper from './style';

const FeatureCard = ({
  titleText,
  // paraText,
  btnText,
  cardImg,
  className,
  link,
}) => {
  const navigate = useNavigate();
  const handleCardClick = () => {
    if (!link) return;

    if (link.startsWith('http')) {
      window.open(link, '_blank', 'nofollow noopener noreferrer'); // open new tab for external link
    } else {
      navigate(link);
    }
  };
  return (
    <FeatureCardWrapper className={`feature-card ${className}`} onClick={handleCardClick}>
      <Box className="text-wrap">
        <Box className="text-box">
          {titleText && (
            <Typography variant="h6" className="title-text">
              {titleText}
            </Typography>
          )}
          {/* {paraText && (
            <Typography variant="body1" className="para-text">
              {paraText}
            </Typography>
          )} */}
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
