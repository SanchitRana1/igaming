import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTwoFactorSettingStart } from '../../../redux-saga/twoFactorSetting/setting.redux';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import MultiFactorAuthWrapper from './style';
import {
  setModalContent,
  setOpenAuthPopup,
  setVerificationDetails,
  resendOTPStart,
} from '../../../redux-saga/auth/auth.redux';

const MultiFactorAuth = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const { success: authSuccess } = useSelector((state) => state.auth);
  const { success: twoFactorSuccess } = useSelector((state) => state.twoFactorAuthSetting);

  // ✅ Local state for instant UI update
  const [isTwoFactor, setIsTwoFactor] = useState(userData?.isTwoFactor || false);
  const [pendingToggleValue, setPendingToggleValue] = useState(null);

  // ✅ Sync local state when Redux userData changes
  useEffect(() => {
    setIsTwoFactor(userData?.isTwoFactor || false);
  }, [userData]);
  useEffect(() => {
    if (authSuccess === 'VERIFICATION_SUCCESS' && pendingToggleValue !== null) {
      dispatch(toggleTwoFactorSettingStart({ isTwoFactor: pendingToggleValue }));
    }
  }, [authSuccess, pendingToggleValue, dispatch]);

  useEffect(() => {
    if (twoFactorSuccess && pendingToggleValue !== null) {
      setIsTwoFactor(pendingToggleValue);
      setPendingToggleValue(null);
    }
  }, [twoFactorSuccess, pendingToggleValue]);

  const sendOtpFor2FA = (newValue) => {
    setPendingToggleValue(newValue);

    dispatch(
      setVerificationDetails({
        message: 'Please enter the OTP sent to your email',
        verificationDetails: { userId: userData?.id },
      })
    );
    dispatch(setModalContent('confirmPinForm'));
    dispatch(setOpenAuthPopup(true));
    dispatch(resendOTPStart({ userId: userData?.id }));
  };

  const toggleTwoFactor = (e) => {
    e.preventDefault();
    const newValue = !isTwoFactor;
    sendOtpFor2FA(newValue);
  };

  return (
    <AccountContentCard
      title="Two-Factor Authentication"
      subheader="Add an extra layer of security to protect your account"
    >
      <MultiFactorAuthWrapper>
        <CustomTextField
          inputType="switchField"
          switchLabel={`Two-Factor Authentication: ${isTwoFactor ? 'ON' : 'OFF'}`}
          onChange={toggleTwoFactor}
          switchChecked={isTwoFactor}
          labelPlacement="bottom"
        />
      </MultiFactorAuthWrapper>
    </AccountContentCard>
  );
};

export default MultiFactorAuth;
