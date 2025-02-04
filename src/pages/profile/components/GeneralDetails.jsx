import React, { useState } from 'react';
import '../ProfileSectionStyle.scss';
import { Grid, Stack } from '@mui/material';
import dayjs from 'dayjs';
import { Formik, Form } from 'formik';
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

  const { renderUserSignupSchema, handleProfileSubmit, t, renderPersonalDetailsInitialValues, formsTypes } =
    useProfileHooks();

  return (
    <Stack spacing={2.5}>
      <Formik
        enableReinitialize
        initialValues={renderPersonalDetailsInitialValues}
        validationSchema={renderUserSignupSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.personalDetails)}
      >
        {({ values, handleChange, handleBlur, setFieldValue }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('personalDetails')}
              cardActions={
                <CustomButton type="submit" buttonType="primary">
                  {t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={3}>
                <Grid item md={12} xs={12}>
                  <ProfileImageUpload />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('firstName') })}
                    inputLabel={t('firstName')}
                    name="firstName"
                    value={values?.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('lastName') })}
                    inputLabel={t('lastName')}
                    name="lastName"
                    value={values?.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('username') })}
                    inputLabel={t('username')}
                    name="username"
                    value={values?.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="dateField"
                    placeholder={t('enterText', { name: t('dateOfBirth') })}
                    inputLabel={t('dateOfBirth')}
                    name="dateOfBirth"
                    value={values?.dateOfBirth ? dayjs(values.dateOfBirth) : null}
                    onChange={(newValue) => {
                      setFieldValue('dateOfBirth', newValue ? newValue.toISOString() : '');
                    }}
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>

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
