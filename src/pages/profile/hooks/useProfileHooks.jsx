import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { fetchUserStart } from '../../../redux-saga/profile/profile.redux';
import { personalDetailsInitialValues, personalDetailsSchema } from '../schema';
import formsTypes from '../constant';
import { updateUserProfilePictureStart } from '../../../redux-saga/user/user.redux';

const useProfileHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userData } = useSelector((state) => state.profile);
  const personalDetails = {
    username: userData?.username || '',
    firstName: userData?.firstName || '',
    dateOfBirth: userData?.dateOfBirth || '',
    lastName: userData?.lastName || '',
  };

  useEffect(() => {
    dispatch(fetchUserStart());
  }, [dispatch]);

  const handleProfileSubmit = (values, type) => {
    const payload = {
      email: userData?.email,
      firstName: userData?.firstName,
      lastName: userData?.lastName,
      username: userData?.username,
      dateOfBirth: userData?.dateOfBirth,
      address: userData?.address,
      zipCode: userData?.zipCode,
      countryCode: userData?.countryCode,
      city: userData?.city,
      phone: userData?.phone,
      type,
      ...values,
    };
    console.log(payload);
    dispatch(updateUserProfilePictureStart(payload));
  };
  const renderPersonalDetailsInitialValues = useMemo(() => personalDetailsInitialValues(personalDetails), [userData]);
  const renderUserSignupSchema = useMemo(() => personalDetailsSchema(t), [t]);
  return {
    userData,
    renderUserSignupSchema,
    handleProfileSubmit,
    t,
    renderPersonalDetailsInitialValues,
    formsTypes,
  };
};

export default useProfileHooks;
