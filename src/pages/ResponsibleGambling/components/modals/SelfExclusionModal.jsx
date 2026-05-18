import React from 'react';
import { Form, Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { Box, Grid, Typography } from '@mui/material';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import AuthFormWrapper from '../../../Auth/style';
import { SelfExclusionSchema } from '../../schema';

const SelfExclusionModal = ({ show, loading, initialValues, handleSubmit, handleClose }) => {
  const { t } = useTranslation();

  const options = [
    { value: '1d', label: t('oneDay') },
    { value: '7d', label: t('sevenDays') },
    { value: '30d', label: t('thirtyDays') },
    { value: '6M', label: t('sixMonths') },
    { value: '12M', label: t('twelveMonths') },
    { value: '-1', label: t('permanent') },
  ];

  return (
    <CustomModalDialog
      onClose={handleClose}
      open={show}
      fullWidth
      dialogTitleContent={
        <Typography variant="h1" className="dialog-title-text">
          {t('selfExclusion')}
        </Typography>
      }
    >
      <AuthFormWrapper>
        <Box className="auth-form-box auth-forgot-password-form-box">
          <Formik initialValues={initialValues} onSubmit={handleSubmit} validationSchema={SelfExclusionSchema}>
            {({ values, handleChange, handleBlur }) => (
              <Form autoComplete="off">
                <Grid item md={12} xs={12}>
                  <CustomTextField
                    inputType="selectField"
                    inputLabel={t('selfExclusionType')}
                    name="selfExclusionType"
                    value={values.selfExclusionType}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    options={options}
                  />
                </Grid>

                <Box className="btn-box" sx={{ mb: '0 !important' }}>
                  <CustomButton buttonType="primary" type="submit" fullWidth disabled={loading}>
                    {loading ? <ThreeDotLoader /> : t('Submit')}
                  </CustomButton>
                </Box>
              </Form>
            )}
          </Formik>
        </Box>
      </AuthFormWrapper>
    </CustomModalDialog>
  );
};

export default SelfExclusionModal;
