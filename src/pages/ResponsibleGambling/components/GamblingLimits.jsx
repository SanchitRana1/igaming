import React from 'react';
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import { Formik, Form } from 'formik';
import { useTranslation } from 'react-i18next';
import ResponsibleGamblingContentCard from '@component/Common_UI/ResponsibleGamblingContentCard/ResponsibleGamblingContentCard';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import responsibleGamblingTextContent from './constant';
import useResponsibleGambling from '../hooks/useResponsibleGambling';
import validationSchema from '../schema';
import PasswordModal from './modals/PasswordModal';

const GamblingLimits = () => {
  const { t } = useTranslation();
  const {
    loading,
    initialValues,
    limitPeriodOptions,
    limitTypeOptions,
    isPasswordModalOpen,
    setLimitType,
    setLimitPeriod,
    setPasswordModalOpen,
    handleGamblingSubmit,
    handlePasswordSubmit,
  } = useResponsibleGambling();

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => handleGamblingSubmit(values, resetForm)}
      >
        {({ values, handleChange }) => (
          <Form>
            <ResponsibleGamblingContentCard
              bgImgSrc={responsibleGamblingTextContent.bgImgSrc}
              brandLogo={responsibleGamblingTextContent.brandLogo}
              title={t('gamblingLimits')}
              cardActions={
                <CustomButton buttonType="primary" type="submit" disabled={loading}>
                  {loading ? <ThreeDotLoader /> : t('addLimit')}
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
                    inputLabel={t('limitType')}
                    name="limitType"
                    value={values.limitType}
                    onChange={(e) => {
                      handleChange(e);
                      setLimitType(e.target.value);
                    }}
                    options={limitTypeOptions}
                  />
                </Grid>

                <Grid item md={12} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    inputLabel={t('limitAmount')}
                    name="limitAmount"
                    placeholder={t('enterLimitAmount')}
                    value={values.limitAmount}
                    onChange={handleChange}
                    required
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Box className="icon-box">
                            {/* <img src='/assets/images/stock-images/currency-usd-img.webp' alt="Currency" /> */}
                          </Box>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid item md={12} xs={12}>
                  <CustomTextField
                    inputType="selectField"
                    inputLabel={t('limitPeriod')}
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

      {isPasswordModalOpen && (
        <PasswordModal
          loading={loading}
          handleClose={() => setPasswordModalOpen(!isPasswordModalOpen)}
          show={isPasswordModalOpen}
          initialValues={{ password: '' }}
          handlePasswordSubmit={handlePasswordSubmit}
        />
      )}
    </>
  );
};

export default GamblingLimits;
