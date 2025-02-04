import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import useBasicHook from '../hooks/useBasicHook';
import AuthFormWrapper from '../../style';

const BasicStep = ({ handleNext }) => {
  const { t } = useTranslation();
  const { languageOptions, selectedValue, handleSelectChange, handleBasicFormData } = useBasicHook();
  
  return (
    <AuthFormWrapper>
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

      <Box className="btn-box">
        <CustomButton
          buttonType="primary"
          fullWidth
          onClick={() => {
            handleNext();
            handleBasicFormData();
          }}
        >
          {t('confirm')}
        </CustomButton>
      </Box>
    </AuthFormWrapper>
  );
};

export default BasicStep;
