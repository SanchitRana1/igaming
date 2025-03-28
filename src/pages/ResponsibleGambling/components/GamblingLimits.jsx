import React from 'react';
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import { Formik, Form } from 'formik';
import ResponsibleGamblingContentCard from '../../../components/Common_UI/ResponsibleGamblingContentCard/ResponsibleGamblingContentCard';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import { responsibleGamblingTextContent } from './constant';
import currencyIcon from '../../../../public/assets/images/stock-images/currency-usd-img.webp';
import useResponsibleGambling from '../hooks/useResponsibleGambling';
import validationSchema from '../schema';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';

const GamblingLimits = () => {
  const {
    loading,
    initialValues,
    limitPeriodOptions,
    limitTypeOptions,
    setLimitType,
    setLimitPeriod,
    handleSubmitLimit,
  } = useResponsibleGambling();

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmitLimit}
    >
      {({ values, handleChange }) => (
        <Form>
          <ResponsibleGamblingContentCard
            bgImgSrc={responsibleGamblingTextContent.bgImgSrc}
            brandLogo={responsibleGamblingTextContent.brandLogo}
            title="Gambling Limits"
            cardActions={
              <CustomButton buttonType="primary" type="submit" disabled={loading}>
                {loading ? <ThreeDotLoader /> : 'Add Limit'}
              </CustomButton>
            }
          >
            <Box className="text-box">
              <Typography variant="h5" className="heading-text">
                {responsibleGamblingTextContent.gamblingLimitsContent.headingText}
              </Typography>
              <Typography component="p" className="para-text">
                {responsibleGamblingTextContent.gamblingLimitsContent.paraText}
              </Typography>
            </Box>

            <Grid container spacing={1.5} mt={0}>
              <Grid item md={12} xs={12}>
                <CustomTextField
                  inputType="selectField"
                  inputLabel="Limit Type"
                  name="limitType"
                  value={values.limitType}
                  onChange={(e) => {
                    handleChange(e);
                    setLimitType(e.target.value);
                  }}
                  options={limitTypeOptions}
                  // error={touched.limitType && Boolean(errors.limitType)}
                  // helperText={touched.limitType && errors.limitType}
                />
              </Grid>

              <Grid item md={12} xs={12}>
                <CustomTextField
                  inputType="textField"
                  inputLabel="Limit Amount"
                  name="limitAmount"
                  placeholder="Enter Limit Amount"
                  value={values?.limitAmount}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  required
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Box className="icon-box">
                          <img src={currencyIcon} alt="Currency" />
                        </Box>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item md={12} xs={12}>
                <CustomTextField
                  inputType="selectField"
                  inputLabel="Limit Period"
                  name="limitPeriod"
                  value={values.limitPeriod}
                  onChange={(e) => {
                    handleChange(e);
                    setLimitPeriod(e.target.value);
                  }}
                  options={limitPeriodOptions}
                />
              </Grid>
            </Grid>
          </ResponsibleGamblingContentCard>
        </Form>
      )}
    </Formik>
  );
};

export default GamblingLimits;
