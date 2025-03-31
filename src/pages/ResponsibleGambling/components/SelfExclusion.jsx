import React from 'react';
import { Box, Typography } from '@mui/material';
import ResponsibleGamblingContentCard from '../../../components/Common_UI/ResponsibleGamblingContentCard/ResponsibleGamblingContentCard';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import { responsibleGamblingTextContent } from './constant';

const SelfExclusion = () => {
  console.log();

  return (
    <ResponsibleGamblingContentCard
      bgImgSrc={responsibleGamblingTextContent.bgImgSrc}
      brandLogo={responsibleGamblingTextContent.brandLogo}
      title="Self Exclusion"
      cardActions={
        <CustomButton buttonType="primary" type="submit">
          Request Self Exclusion
        </CustomButton>
      }
    >
      <Box className="text-box">
        <Typography variant="h5" className="heading-text">
          {responsibleGamblingTextContent.selfExclusionContent.headingText}
        </Typography>
        <Typography component="p" className="para-text">
          {responsibleGamblingTextContent.selfExclusionContent.paraText}
        </Typography>
      </Box>
    </ResponsibleGamblingContentCard>
  );
};

export default SelfExclusion;
