import React from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { ProfileWrapper } from '../style';
import { MultiFactorAuthWrapper } from './style';
import CustomSwitch from '../../../components/common-ui/CustomSwitch/CustomSwitch';
import { toggleTwoFactorSettingStart } from '../../../redux-saga/twoFactorSetting/setting.redux';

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
    <ProfileWrapper>
      <MultiFactorAuthWrapper>
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            Two-Factor Authentication
          </Typography>
          <CustomSwitch checked={userData?.isTwoFactor} onChange={toggleTwoFactor} />
        </Box>
      </MultiFactorAuthWrapper>
    </ProfileWrapper>
  );
};

export default MultiFactorAuth;
