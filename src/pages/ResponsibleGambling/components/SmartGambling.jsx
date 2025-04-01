import React from 'react';
import { Box, Typography } from '@mui/material';
import ResponsibleGamblingContentCard from '../../../components/Common_UI/ResponsibleGamblingContentCard/ResponsibleGamblingContentCard';
import responsibleGamblingTextContent from './constant';

const SmartGambling = () => {
  console.log();

  return (
    <ResponsibleGamblingContentCard
      bgImgSrc={responsibleGamblingTextContent.bgImgSrc}
      brandLogo={responsibleGamblingTextContent.brandLogo}
      title="Smart Gambling"
    >
      <Box className="text-box">
        <Typography variant="h5" className="heading-text">
          {responsibleGamblingTextContent.smartGamblingContent.headingText}
        </Typography>
        <Typography component="p" className="para-text">
          {responsibleGamblingTextContent.smartGamblingContent.paraText}
        </Typography>
      </Box>
    </ResponsibleGamblingContentCard>
  );
};

export default SmartGambling;
