import React from 'react';
import { Form, Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@mui/material';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import AuthFormWrapper from '../../../Auth/style';
import { PasswordSchema } from '../../schema';

const PasswordModal = ({ show, loading, initialValues, handlePasswordSubmit, handleClose }) => {
  const { t } = useTranslation();

  return (
    <CustomModalDialog
      onClose={handleClose}
      open={show}
      fullWidth
      dialogTitleContent={
        <Typography variant="h1" className="dialog-title-text">
          {t('Authenticate')}
        </Typography>
      }
    >
      <AuthFormWrapper>
        <Box className="auth-form-box auth-forgot-password-form-box">
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={PasswordSchema}
            onSubmit={handlePasswordSubmit}
          >
            {({ values, handleChange, handleBlur }) => (
              <Form autoComplete="off">
                <CustomTextField
                  inputType="passwordField"
                  placeholder={t('enterText', { name: t('password') })}
                  inputLabel={t('password')}
                  name="password"
                  value={values?.password}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  onBlur={handleBlur}
                />
                <Box className="btn-box" sx={{ mb: '0 !important' }}>
                  <CustomButton buttonType="primary" type="submit" fullWidth disabled={loading}>
                    {loading ? <ThreeDotLoader /> : t('submit')}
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

export default PasswordModal;
