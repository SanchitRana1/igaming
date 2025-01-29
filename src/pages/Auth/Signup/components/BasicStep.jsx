import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import Captcha from '../../components/captcha/Captcha';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import useBasicHook from '../hooks/useBasicHook';

const BasicStep = ({ handleNext }) => {
  const { t } = useTranslation();
  const {
    languageOptions,
    selectedValue,
    handleSelectChange,
    captcha,
    setCaptcha,
    error,
    setError,
    handleBasicFormData,
  } = useBasicHook();
  return (
    <>
      <Box className="text-box">
        <Typography variant="h5" className="title-text">
          {t('selectYourPreferredLanguage')}
        </Typography>
        <Typography component="p" className="para-text">
          {t('stakeAvailableSeveralLanguages')}
        </Typography>
      </Box>
      <CustomTextField
        inputType="selectField"
        value={selectedValue}
        defaultValue={selectedValue?.[0]}
        onChange={handleSelectChange}
        options={languageOptions}
        name="selectedLanguage"
      />

      <Captcha error={error} setCaptcha={setCaptcha} />
      <Box className="btn-box">
        <CustomButton
          buttonType="primary"
          fullWidth
          disabled={!captcha}
          onClick={() => {
            if (!captcha) {
              setError({ ...error, captchaError: !captcha });
            } else {
              handleNext();
              handleBasicFormData();
            }
          }}
        >
          {t('confirm')}
        </CustomButton>
      </Box>
    </>
  );
};

export default BasicStep;
