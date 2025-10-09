import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { toggleTwoFactorSettingStart, resetTwoFactorState } from '../../../redux-saga/twoFactorSetting/setting.redux';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import MultiFactorAuthWrapper from './style';
import {
  setModalContent,
  setOpenAuthPopup,
  setVerificationDetails,
  resendOTPStart,
  resetAuthSuccess,
} from '../../../redux-saga/auth/auth.redux';

const MultiFactorAuth = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const { success: authSuccess, openAuthPopUp } = useSelector((state) => state.auth);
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
      dispatch(resetAuthSuccess());
    }
  }, [authSuccess, pendingToggleValue, dispatch]);

  useEffect(() => {
    if (twoFactorSuccess && pendingToggleValue !== null) {
      setIsTwoFactor(pendingToggleValue);
      setPendingToggleValue(null);
      dispatch(resetTwoFactorState());
    }
  }, [twoFactorSuccess, pendingToggleValue, dispatch]);

  useEffect(() => {
    if (!openAuthPopUp && pendingToggleValue !== null) {
      setPendingToggleValue(null);
    }
  }, [openAuthPopUp, pendingToggleValue]);

  useEffect(
    () => () => {
      dispatch(resetAuthSuccess());
      dispatch(resetTwoFactorState());
    },
    [dispatch]
  );

  const sendOtpFor2FA = (newValue) => {
    dispatch(resetAuthSuccess());
    dispatch(resetTwoFactorState());

    setPendingToggleValue(newValue);

    dispatch(
      setVerificationDetails({
        message: t('pleaseEnterOTPSentToEmail'),
        verificationDetails: { userId: userData?.id },
      })
    );
    dispatch(setModalContent('confirmPinForm'));
    dispatch(setOpenAuthPopup(true));
    dispatch(resendOTPStart({ userId: userData?.id }));
  };

  const toggleTwoFactor = (e) => {
    e.preventDefault();
    if (pendingToggleValue !== null) {
      return;
    }

    const newValue = !isTwoFactor;
    sendOtpFor2FA(newValue);
  };

  return (
    <AccountContentCard title={t('twoFactorAuthentication')} subheader={t('addExtraLayerOfSecurity')}>
      <MultiFactorAuthWrapper>
        <CustomTextField
          inputType="switchField"
          switchLabel={`${t('twoFactorAuthentication')}: ${isTwoFactor ? t('on') : t('off')}${pendingToggleValue !== null ? ` (${t('pendingVerification')})` : ''}`}
          onChange={toggleTwoFactor}
          switchChecked={isTwoFactor}
          labelPlacement="bottom"
          disabled={pendingToggleValue !== null}
        />
      </MultiFactorAuthWrapper>
    </AccountContentCard>
  );
};

export default MultiFactorAuth;
