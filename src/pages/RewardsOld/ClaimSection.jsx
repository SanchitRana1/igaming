import { Box, Card, CardContent, Typography } from '@mui/material';
import React from 'react';
// import { CustomPrimaryButton } from '../../components/common-ui/CustomButtons/CustomButton';
import notify from '../../helpers/notify.helpers';
import CustomButton from '../../components/Common_UI/CustomButton/CustomButton';

const ClaimSection = () => {
  const claim = () => {
    notify('ERROR', 'Section Under Development!');
  };
  return (
    <Card className="unclaimed-card">
      <CardContent>
        <Box className="heading-text-box">
          <Typography variant="subtitle1">Unclaimed</Typography>
        </Box>
        <Box className="text-box">
          <Typography variant="subtitle1" className="text">
            $0.00
          </Typography>
        </Box>
        <CustomButton fullWidth onClick={() => claim()}>
          Claim
        </CustomButton>
      </CardContent>
    </Card>
  );
};
export default ClaimSection;
