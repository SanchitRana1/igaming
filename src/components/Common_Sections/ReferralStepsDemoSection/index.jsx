import React from 'react';
import { Box, Typography } from '@mui/material';
import ReferralStepsDemoWrapper from './style';
import referralStepsDemoTextContent from './constant';
import VideoIcon from '../../../assets/icons/Video';
import CustomHeading from '../../Common_UI/CustomHeading/CustomHeading';

const ReferralStepsDemoSection = () => {
  const { headingText, stepsContent } = referralStepsDemoTextContent;

  return (
    <ReferralStepsDemoWrapper className="referral-steps-demo-wrapper">
      <Box className="referral-steps-demo-section">
        <Box className="referral-steps-demo-wrap">
          <CustomHeading headingText={headingText} />

          <Box className="referral-steps-demo-box">
            {stepsContent && stepsContent.length > 0 && (
              <Box className="text-wrap">
                {stepsContent.map((step, index) => (
                  <Box key={index} className="text-box">
                    <Typography variant="h6" className="step-label-text">
                      {step.stepLabelText}
                    </Typography>
                    <Typography component="p" className="step-text">
                      {step.stepText}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}

            <Box className="referral-steps-video-box">
              <VideoIcon />
            </Box>
          </Box>
        </Box>
      </Box>
    </ReferralStepsDemoWrapper>
  );
};

export default ReferralStepsDemoSection;
