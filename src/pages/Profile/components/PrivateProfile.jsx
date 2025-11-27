import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { togglePrivateProfileStart, resetPrivateProfileState } from '../../../redux-saga/privateProfile/private.redux';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import MultiFactorAuthWrapper from './style';

const PrivateProfile = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const { success: privateSuccess, loading: privateLoading } = useSelector((state) => state.privateProfileSetting);

  const [isPrivate, setIsPrivate] = useState(userData?.isPrivate || false);
  const [pendingToggleValue, setPendingToggleValue] = useState(null);

  useEffect(() => {
    setIsPrivate(userData?.isPrivate || false);
  }, [userData]);

  useEffect(() => {
    if (privateSuccess && pendingToggleValue !== null) {
      setIsPrivate(pendingToggleValue);
      setPendingToggleValue(null);
      dispatch(resetPrivateProfileState());
    }
  }, [privateSuccess, pendingToggleValue, dispatch]);

  useEffect(
    () => () => {
      dispatch(resetPrivateProfileState());
    },
    [dispatch]
  );

  const togglePrivate = () => {
    const newVal = !isPrivate;
    setPendingToggleValue(newVal);
    dispatch(togglePrivateProfileStart({ isPrivate: newVal }));
  };

  return (
    <AccountContentCard title={t('MakePrivateProfile')} subheader={t('privateProfileDescription')}>
      <MultiFactorAuthWrapper>
        <CustomTextField
          inputType="switchField"
          switchLabel={`${t('MakePrivateProfile')}: ${isPrivate ? t('on') : t('off')}${pendingToggleValue !== null ? ` (${t('pendingVerification')})` : ''}`}
          onChange={togglePrivate}
          switchChecked={isPrivate}
          labelPlacement="bottom"
          disabled={pendingToggleValue !== null || privateLoading}
        />
      </MultiFactorAuthWrapper>
    </AccountContentCard>
  );
};

export default PrivateProfile;
