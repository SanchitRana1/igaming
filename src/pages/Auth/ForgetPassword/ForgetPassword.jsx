import React from 'react';
import { Form, Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { Box } from '@mui/material';
import '../AuthFormsStyle.scss';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import useForgetPasswordHooks from './hooks/useForgetPasswordHooks';
import { initailValues, userForgetPasswordSchema } from './schema';

const ForgetPassword = () => {
  const { handleForgetPasswordSubmit, forgotPasswordLoading } = useForgetPasswordHooks();
  const { t } = useTranslation();
  return (
    <Box className="auth-form-box auth-forgot-password-form-box">
      <Formik
        enableReinitialize
        initialValues={initailValues}
        validationSchema={userForgetPasswordSchema}
        onSubmit={handleForgetPasswordSubmit}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <CustomTextField
              inputType="textField"
              placeholder={t('enterText', { name: t('email') })}
              inputLabel={t('email')}
              value={values?.email}
              onChange={handleChange}
              handleBlur={handleBlur}
              name="email"
            />
            <Box className="btn-box" sx={{ mb: '0 !important' }}>
              <CustomButton buttonType="primary" type="submit" fullWidth disabled={forgotPasswordLoading}>
                {t('recoverPassword')}
              </CustomButton>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default ForgetPassword;
