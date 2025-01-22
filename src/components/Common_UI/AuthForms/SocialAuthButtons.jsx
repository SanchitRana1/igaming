import React from 'react';
import './AuthFormsStyle.scss';
import { Box, Grid } from '@mui/material';
import CustomButton from '../CustomButton/CustomButton';

const SocialAuthButtons = () => {
  console.log();

  return (
    <Box className="social-auth-buttons-box">
      <Grid container spacing={1}>
        <Grid item xs={6}>
          <CustomButton
            buttonType="tertiary"
            fullWidth
            startIcon={<img src="../../../../public/assets/images/stock-images/gmail-logo.webp" alt="Icon" />}
          >
            Gmail
          </CustomButton>
        </Grid>
        <Grid item xs={6}>
          <CustomButton
            buttonType="tertiary"
            fullWidth
            startIcon={<img src="../../../../public/assets/images/stock-images/twitch-logo.webp" alt="Icon" />}
          >
            Twitch
          </CustomButton>
        </Grid>
        <Grid item xs={6}>
          <CustomButton
            buttonType="tertiary"
            fullWidth
            startIcon={<img src="../../../../public/assets/images/stock-images/metamask-logo.webp" alt="Icon" />}
          >
            Metamask
          </CustomButton>
        </Grid>
        <Grid item xs={6}>
          <CustomButton
            buttonType="tertiary"
            fullWidth
            startIcon={<img src="../../../../public/assets/images/stock-images/phantom-logo.webp" alt="Icon" />}
          >
            Phantom
          </CustomButton>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SocialAuthButtons;
