import React, { useState } from 'react';
import '../ProfileSectionStyle.scss';
import { Grid, Stack } from '@mui/material';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import ProfileImageUpload from '../../../components/Common_UI/ProfileImageUpload/ProfileImageUpload';
import useProfileHooks from '../hooks/useProfileHooks';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';

const GeneralDetails = () => {
  const stateOptions = [
    { value: 'state_01', label: 'State' },
    { value: 'state_02', label: 'State' },
    { value: 'state_03', label: 'State' },
  ];

  const [selectedValue, setSelectedValue] = useState('state_01');

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const { userData } = useProfileHooks();

  console.log('userData', userData);

  return (
    <Stack spacing={2.5}>
      <AccountContentCard title="Personal Details" cardActions={<CustomButton buttonType="primary">Save</CustomButton>}>
        <Grid container spacing={1.5}>
          <Grid item md={12} xs={12}>
            <ProfileImageUpload />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField inputType="textField" placeholder="First name" inputLabel="First Name" />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField inputType="textField" placeholder="Last name" inputLabel="Last Name" />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField inputType="textField" placeholder="Username" inputLabel="Username" />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField inputType="dateField" placeholder="Date of Birth" inputLabel="Date of Birth" />
          </Grid>
        </Grid>
      </AccountContentCard>

      <AccountContentCard title="Address" cardActions={<CustomButton buttonType="primary">Save</CustomButton>}>
        <Grid container spacing={1.5}>
          <Grid item md={6} xs={12}>
            <CustomTextField inputType="textField" placeholder="Address" inputLabel="Address" />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField inputType="textField" placeholder="Zip code" inputLabel="Zip Code" />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField
              inputType="selectField"
              value={selectedValue}
              defaultValue={selectedValue[0]}
              onChange={handleSelectChange}
              options={stateOptions}
              inputLabel="Country"
            />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField
              inputType="selectField"
              value={selectedValue}
              defaultValue={selectedValue[0]}
              onChange={handleSelectChange}
              options={stateOptions}
              inputLabel="City"
            />
          </Grid>
        </Grid>
      </AccountContentCard>

      <AccountContentCard title="Email" cardActions={<CustomButton buttonType="primary">Confirm Email</CustomButton>}>
        <Grid container spacing={1.5}>
          <Grid item md={12} xs={12}>
            <CustomTextField inputType="textField" placeholder="Email" inputLabel="Email" />
          </Grid>
        </Grid>
      </AccountContentCard>

      <AccountContentCard
        title="Phone Number"
        subheader="We only service areas that are listed in the available country code list."
        cardActions={<CustomButton buttonType="primary">Submit</CustomButton>}
      >
        <Grid container spacing={1.5}>
          <Grid item md={6} xs={12}>
            <CustomTextField
              inputType="selectField"
              value={selectedValue}
              defaultValue={selectedValue[0]}
              onChange={handleSelectChange}
              options={stateOptions}
              inputLabel="Country Code"
            />
          </Grid>

          <Grid item md={6} xs={12}>
            <CustomTextField inputType="textField" placeholder="Phone number" inputLabel="Phone Number" />
          </Grid>
        </Grid>
      </AccountContentCard>
    </Stack>
  );
};

export default GeneralDetails;
