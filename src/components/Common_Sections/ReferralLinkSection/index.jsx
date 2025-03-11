import React from 'react';
import { Box, Typography } from '@mui/material';
import ReferralLinkWrapper from './style';
import CustomTextField from '../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const ReferralLinkSection = ({ titleText, referralLinkText, btnText }) => {
  console.log();

  return (
    <ReferralLinkWrapper className="referral-link-wrapper">
      <Box className="referral-link-section">
        <Box className="referral-link-wrap">
          <Box className="referral-link-box">
            <Box className="text-box">
              {titleText && (
                <Typography variant="h6" className="title-text">
                  {titleText}
                </Typography>
              )}
            </Box>

            <Box className="referral-link-form-box">
              {referralLinkText && (
                <CustomTextField inputType="textField" placeholder="Referral Link" value={referralLinkText} />
              )}
              {btnText && <CustomButton buttonType="primary">{btnText}</CustomButton>}
            </Box>
          </Box>
        </Box>
      </Box>
    </ReferralLinkWrapper>
  );
};

export default ReferralLinkSection;
