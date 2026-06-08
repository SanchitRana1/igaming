import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { fetchCountryStart, fetchUserStart, updateProfileStart } from '@reduxSaga/profile/profile.redux';
import { addressSchema, emailSchema, personalDetailsSchema, phoneNumberSchema, verificationSchema } from '../schema';
import formsTypes, { genderList } from '../constant';
import { sendVerifyEmailStart } from '../../../redux-saga/auth/auth.redux';

const useProfileHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userData, isUpdateProfileLoader, updateProfileLoader, countryData } = useSelector((state) => state.profile);
  const { sendVerifyEmailSuccess, sendVerifyEmailLoader } = useSelector((state) => state.auth);

  const renderPersonalDetailsInitialValues = {
    username: userData?.username || '',
    firstName: userData?.firstName || '',
    dateOfBirth: userData?.dateOfBirth || '',
    gender: userData?.gender || '',
    lastName: userData?.lastName || '',
  };

  const renderAddressInitialValue = {
    address: userData?.address || '',
    zipCode: userData?.zipCode || '',
    countryCode: userData?.countryCode || '',
    city: userData?.city || '',
  };

  const renderSocialInitialValue = {
    email: userData?.email || '',
  };

  const renderPhoneInitialValue = {
    countryCode: userData?.countryCode || '',
    phone: userData?.phone || '',
  };

  const handleProfileSubmit = (values, type) => {
    const { dateOfBirth, ...rest } = values;
    const payload = {
      type,
      ...(dateOfBirth ? { dateOfBirth } : {}),
      ...rest,
    };
    dispatch(updateProfileStart(payload));
  };

  const handleEmailVerify = (values) => {
    dispatch(sendVerifyEmailStart({ email: userData?.email || values?.email }));
  };

  const NumberFieldValidation = (event) => {
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
    const allowedFields = ['zipCode', 'phone'];

    const regex = /^[0-9]$/;
    if (!regex.test(event.key) && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
    if (allowedFields.includes(event.target.name) && !allowedKeys.includes(event.key)) {
      if (event.target.value.length > 20) {
        event.preventDefault();
      }
    }
  };

  const renderUserSignupSchema = useMemo(() => personalDetailsSchema(t), [t]);
  const renderPhoneNumberSchema = useMemo(() => phoneNumberSchema(t), [t]);
  const renderEmailSchema = useMemo(() => emailSchema(t), [t]);
  const renderAddressSchema = useMemo(() => addressSchema(t), [t]);
  const renderVerificationSchema = useMemo(() => verificationSchema(t), [t]);
  const renderCountryData = useMemo(() => {
    const excludedCountryCodes = [
      'IQ',
      'KP',
      'MM',
      'DZ',
      'AO',
      'BF',
      'CM',
      'CG',
      'HT',
      'KE',
      'LA',
      'LB',
      'ML',
      'MZ',
      'NA',
      'NP',
      'NI',
      'NG',
      'SD',
      'SY',
      'TZ',
      'VE',
      'VN',
      'US',
    ];
    const result = countryData
      ?.filter((country) => !excludedCountryCodes.includes(country?.code))
      ?.map((country) => ({
        value: country?.code,
        label: `${country?.name} (${country?.code})`,
      }));
    return result || [];
  }, [countryData]);

  const renderGenderList = useMemo(() => {
    const result = genderList?.map((genderItems) => ({ ...genderItems, label: t(genderItems.label) }));
    return result || [];
  }, [t]);

  const isPersonalDetailsReadOnly = useMemo(() => {
    const requiredFields = ['username', 'firstName', 'dateOfBirth', 'gender', 'lastName'];
    return requiredFields.every((key) => {
      const val = userData?.[key];
      return val !== undefined && val !== null && String(val).trim() !== '';
    });
  }, [userData]);

  useEffect(() => {
    dispatch(fetchUserStart());
    dispatch(fetchCountryStart());
  }, [dispatch]);

  return {
    userData,
    renderUserSignupSchema,
    handleProfileSubmit,
    t,
    renderPersonalDetailsInitialValues,
    renderAddressInitialValue,
    renderSocialInitialValue,
    renderPhoneInitialValue,
    isPersonalDetailsReadOnly,
    formsTypes,
    isUpdateProfileLoader,
    updateProfileLoader,
    renderCountryData,
    NumberFieldValidation,
    handleEmailVerify,
    renderGenderList,
    renderPhoneNumberSchema,
    renderEmailSchema,
    renderAddressSchema,
    renderVerificationSchema,
    sendVerifyEmailLoader,
    sendVerifyEmailSuccess,
  };
};

export default useProfileHooks;
