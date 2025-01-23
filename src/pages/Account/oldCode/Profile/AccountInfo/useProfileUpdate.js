/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import useCountries from '../../../../hooks/useCountries';
import { resetUserCommonState, updateUserDataStart } from '../../../../redux-saga/user/user.redux';
import { validateLetters } from '../../../../utils/formValidation';

const initialState = {
  firstName: '',
  lastName: '',
  country: {
    code: '',
    name: 'Country',
    id: 0,
  },
  address: '',
  city: '',
};

const useProfileUpdate = (t) => {
  const [editProfileButton, setEditProfileButton] = useState(true);
  const [userDataError, setUserDataError] = useState({ ...initialState, country: '' });
  const countriesList = useCountries();
  const [userData, setUserData] = useState(initialState);
  const countriesListModified = [...countriesList, initialState.country];
  const { userData: userInfo, updateUserInfoLoading, loading, success } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const isDataChanged =
    userData?.firstName.trim() === userInfo?.firstName &&
    userData?.lastName?.trim() === userInfo?.lastName &&
    userData.address?.trim() === userInfo?.addresses?.[0]?.address &&
    userData.city?.trim() === userInfo?.addresses?.[0]?.city &&
    (userData?.country?.code === userInfo?.addresses?.[0]?.countryCode || !userData?.country?.code);

  useEffect(() => {
    if (success === 'PROFILE_UPDATE') {
      setEditProfileButton(true);
    }
    return () => {
      dispatch(resetUserCommonState());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [success]);

  useEffect(() => {
    const country =
      countriesList.find((item) => item.code === userInfo?.addresses?.[0]?.countryCode) || initialState.country;
    setUserData({
      firstName: userInfo?.firstName || '',
      lastName: userInfo?.lastName || '',
      address: userInfo?.addresses?.[0]?.address || '',
      city: userInfo?.addresses?.[0]?.city || '',
      country,
      addresses: userInfo?.addresses,
    });
  }, [userInfo, countriesList, success]);

  const toggleEditButton = () => {
    setEditProfileButton((current) => !current);
  };

  const handleUserInputChange = (e) => {
    const { id, value } = e.target;
    let error = '';
    if (id === 'country') {
      let tempObj = value;
      if (typeof value === 'string') {
        tempObj = { ...initialState.country, name: value };
      }
      setUserData((current) => ({
        ...current,
        [id]: tempObj,
      }));
    } else {
      setUserData((current) => ({
        ...current,
        [id]: value,
      }));
    }

    if (id === 'address') {
      if (value && value?.length < 15) {
        error = t('COMMON.INVALID_ADDRESS');
      }
    }

    if (id === 'city') {
      if (value && value?.length < 4) {
        error = t('COMMON.MIN_MAX_LENGTH_ERRROR');
      }
    }

    if (id !== 'country' && id !== 'address') {
      if (!validateLetters(value)) {
        error = t('COMMON.ONLY_ALPHABETS_ERROR');
      }
    }
    setUserDataError((current) => ({
      ...current,
      [id]: error,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fieldsError = {};
    let isError = false;
    if (!userData.firstName || userDataError.firstName) {
      isError = true;
      fieldsError.firstName = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.FIRST_NAME')}`;
    }
    if (!userData.lastName || userDataError.lastName) {
      isError = true;
      fieldsError.lastName = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.LAST_NAME')}`;
    }
    if (!userData?.country?.id || userDataError.country) {
      isError = true;
      fieldsError.country = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.COUNTRY')}`;
    }
    if (userData.city && userDataError.city) {
      isError = true;
      fieldsError.city = `${t('COMMON.PLEASE_ENTER')} ${t('PROFILE.CITY')}`;
    }
    if (userData.address && userDataError.address) {
      isError = true;
      fieldsError.address = `${t('COMMON.PLEASE_ENTER')} ${t('PROFILE.ADDRESS')}`;
    }

    if (isError) {
      setUserDataError({ ...initialState, country: '', ...fieldsError });
    } else {
      setUserDataError({ ...initialState, country: '' });
      const newAddressArr = [];
      const newAddress = userData?.addresses[0]
        ? { ...userData?.addresses[0], address: userData?.address, city: userData?.city }
        : { address: userData?.address, city: userData?.city };
      newAddressArr.push(newAddress);
      const data = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        address: userData.address,
        city: userData.city,
        countryCode: userData?.country?.code,
        newAddressArr,
      };
      dispatch(updateUserDataStart(data));
    }
  };
  return {
    userData,
    userDataError,
    updateUserInfoLoading,
    loading,
    countriesListModified,
    editProfileButton,
    isDataChanged,
    handleUserInputChange,
    toggleEditButton,
    handleSubmit,
  };
};

export default useProfileUpdate;
