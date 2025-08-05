import React, { useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import dayjs from 'dayjs';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import { CommonStyleWrapper, VerificationWrapper } from './style';

const countryOptions = [
  { value: 'IN', label: 'India' },
  { value: 'US', label: 'United States' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'CA', label: 'Canada' },
  { value: 'AU', label: 'Australia' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
  { value: 'JP', label: 'Japan' },
  { value: 'CN', label: 'China' },
  { value: 'BR', label: 'Brazil' },
];

const Tip = ({ isProfileComplete, emailVerified }) => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [selectedCountry, setSelectedCountry] = useState('');

  const [expandedPanel, setExpandedPanel] = useState(false);

  const handleAccordionChange = (panelId) => (event, isExpanded) => {
    setExpandedPanel(isExpanded ? panelId : false);
  };

  const isVerified = true;

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <VerificationWrapper className="verification-wrapper">
        <Box className="text-box-wrap">
          <Box className="text-box">
            <Typography variant="h6" className="title-text">
              Verification Steps
            </Typography>
            <Typography variant="body1" className="para-text">
              Before you deposit, please complete the verification steps below.
            </Typography>
          </Box>
        </Box>

        <CustomAccordion
          panelId="panel1"
          expanded={expandedPanel === 'panel1'}
          onChange={!emailVerified ? handleAccordionChange('panel1') : () => {}}
          titleText={
            <>
              Email
              <Typography component="span" className={`chip-label ${isVerified ? 'text-success' : 'text-warning'}`}>
                {emailVerified ? 'Verification Completed !' : 'Required'}
              </Typography>
            </>
          }
          accordionContent={
            <Grid container spacing={1}>
              <Grid item us={12}>
                <CustomTextField
                  name="email"
                  inputType="textField"
                  inputLabel="Email"
                  // value={value}
                  placeholder="Enter email"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomButton buttonType="primary" fullWidth type="submit">
                  Send Verification Email
                </CustomButton>
              </Grid>
            </Grid>
          }
        />

        <CustomAccordion
          panelId="panel2"
          expanded={expandedPanel === 'panel2'}
          onChange={!isProfileComplete ? handleAccordionChange('panel2') : () => {}}
          titleText={
            <>
              Verify Level 1
              <Typography component="span" className={`chip-label ${isVerified ? 'text-success' : 'text-warning'}`}>
                {/* Required */}
                {isProfileComplete ? 'Profile Complete' : `Required`}
              </Typography>
            </>
          }
          accordionContent={
            <Grid container spacing={1}>
              <Grid item sm={6} us={12}>
                <CustomTextField
                  name="firstName"
                  inputType="textField"
                  inputLabel="First Name"
                  // value={value}
                  placeholder="Enter first name"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item sm={6} us={12}>
                <CustomTextField
                  name="lastName"
                  inputType="textField"
                  inputLabel="Last Name"
                  // value={value}
                  placeholder="Enter last name"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="dateOfBirth"
                  inputType="dateField"
                  inputLabel="Date of Birth"
                  value={selectedDate}
                  placeholder="Select date"
                  required
                  onChange={(newValue) => setSelectedDate(newValue)}
                  minDate={dayjs().subtract(100, 'year')}
                  maxDate={dayjs()}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="address"
                  inputType="textField"
                  inputLabel="Address"
                  // value={value}
                  placeholder="Enter address"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="postalCode"
                  inputType="textField"
                  inputLabel="Postal Code"
                  // value={value}
                  placeholder="Enter postal code"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="city"
                  inputType="textField"
                  inputLabel="City"
                  // value={value}
                  placeholder="Enter city"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="country"
                  inputType="selectField"
                  inputLabel="Country"
                  value={selectedCountry}
                  placeholder="Choose a country"
                  required
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  options={countryOptions}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="occupation"
                  inputType="textField"
                  inputLabel="Occupation"
                  // value={value}
                  placeholder="Enter occupation"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomButton buttonType="primary" fullWidth type="submit">
                  Submit
                </CustomButton>
              </Grid>
            </Grid>
          }
        />
      </VerificationWrapper>
    </CommonStyleWrapper>
  );
};

export default Tip;
