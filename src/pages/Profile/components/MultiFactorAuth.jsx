import React from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { MultiFactorAuthWrapper } from './style';
import { toggleTwoFactorSettingStart } from '../../../redux-saga/twoFactorSetting/setting.redux';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';

const MultiFactorAuth = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  const toggleTwoFactor = () => {
    dispatch(
      toggleTwoFactorSettingStart({
        isTwoFactor: !userData?.isTwoFactor,
      })
    );
  };

  return (
    <MultiFactorAuthWrapper>
      <Box className="heading-box">
        <Typography variant="h5" className="heading-text">
          Two-Factor Authentication
        </Typography>
        <CustomTextField
          inputType="switchField"
          // switchLabel='Hide 0 balance'
          onChange={toggleTwoFactor}
          switchChecked={userData?.isTwoFactor}
        />
      </Box>
    </MultiFactorAuthWrapper>
  );
};

export default MultiFactorAuth;
