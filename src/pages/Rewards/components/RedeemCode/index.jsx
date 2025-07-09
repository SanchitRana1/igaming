import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import RedeemCodeWrapper from './style';

const RedeemCode = () => {
  console.log();

  return (
    <RedeemCodeWrapper className="redeem-code-wrapper">
      <Box className="redeem-code-section">
        <Box className="redeem-code-wrap">
          <Box className="redeem-code-box">
            <Box className="text-box">
              <Typography variant="h6" className="title-text">
                Claim your special bonus now! Just enter your code in the box and hit Redeem Code to activate it.
              </Typography>
            </Box>

            <Box className="redeem-code-form-box">
              <CustomTextField inputType="textField" placeholder="Enter redeem code here" />
              <CustomButton buttonType="primary">Redeem Code</CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </RedeemCodeWrapper>
  );
};

export default RedeemCode;
