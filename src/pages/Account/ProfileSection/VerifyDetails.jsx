import React, { useState } from 'react';
import './ProfileSectionStyle.scss';
import { Grid, Stack } from '@mui/material';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import DocumentUpload from '../../../components/Common_UI/DocumentUpload/DocumentUpload';

const VerifyDetails = () => {
  const verifyOptions = [
    { value: 'drivingLicense_01', label: 'Driving License' },
    { value: 'drivingLicense_02', label: 'Driving License' },
    { value: 'drivingLicense_03', label: 'Driving License' },
  ];

  const [selectedValue, setSelectedValue] = useState('drivingLicense_01');

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <Stack spacing={2.5}>
      <AccountContentCard
        title="Upload identification"
        subheader="Please upload your identification. This step will unlock more capabilities such as higher betting limits and enhanced account security."
        cardActions={<CustomButton buttonType="primary">Submit</CustomButton>}
      >
        <Grid container spacing={3}>
          <Grid item md={12} xs={12}>
            <CustomTextField
              inputType="selectField"
              value={selectedValue}
              defaultValue={selectedValue[0]}
              onChange={handleSelectChange}
              options={verifyOptions}
              inputLabel="Document Type"
            />
          </Grid>
          
          <Grid item md={6} xs={12}>
            <DocumentUpload inputLabel="Front Side" btnText="Upload front side" />
          </Grid>

          <Grid item md={6} xs={12}>
            <DocumentUpload inputLabel="Back Side" btnText="Upload back side" />
          </Grid>
        </Grid>
      </AccountContentCard>
    </Stack>
  );
};

export default VerifyDetails;
