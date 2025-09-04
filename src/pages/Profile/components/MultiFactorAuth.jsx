import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTwoFactorSettingStart } from '../../../redux-saga/twoFactorSetting/setting.redux';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import MultiFactorAuthWrapper from './style';
// import { setModalContent, setOpenAuthPopup } from '../../../redux-saga/auth/auth.redux';

const MultiFactorAuth = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);

  // ✅ Local state for instant UI update
  const [isTwoFactor, setIsTwoFactor] = useState(userData?.isTwoFactor || false);
  // const [isPinModalOpen, setIsPinModalOpen] = useState(false)

  // ✅ Sync local state when Redux userData changes
  useEffect(() => {
    setIsTwoFactor(userData?.isTwoFactor || false);
  }, [userData]);

  const toggleTwoFactor = (e) => {
    const newValue = e.target.checked;
    setIsTwoFactor(newValue);
    // if (!newValue) {
    //   dispatch(setModalContent('PinForm'))
    //   dispatch(setOpenAuthPopup(true))
    // } else {
    dispatch(toggleTwoFactorSettingStart({ isTwoFactor: newValue }));
    // }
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
