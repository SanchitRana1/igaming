import React from 'react';
import './ProfileSectionStyle.scss';
import { Grid, Stack } from '@mui/material';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';

const SecurityDetails = () => {
  console.log();
  return (
    <Stack spacing={2.5}>
      <AccountContentCard title="Change Password" cardActions={<CustomButton buttonType="primary">Save</CustomButton>}>
        <Grid container spacing={3}>
          <Grid item md={6} xs={12}>
            <CustomTextField inputType="passwordField" placeholder="New password" inputLabel="New Password" />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField inputType="passwordField" placeholder="Confirm password" inputLabel="Confirm Password" />
          </Grid>
          
          <Grid item md={6} xs={12}>
            <CustomTextField inputType="passwordField" placeholder="Old password" inputLabel="Old Password" />
          </Grid>
        </Grid>
      </AccountContentCard>
    </Stack>
  );
};

export default SecurityDetails;
