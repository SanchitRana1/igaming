import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import notify from '../../../../helpers/notify.helpers';
import { validateLetters, validateNumber } from '../../../../utils/formValidation';
import { setKycData, updateKycDataStart } from '../../../../redux-saga/kyc/kyc.redux';
import useCountries from '../../../../hooks/useCountries';

const initialState = {
  firstName: '',
  lastName: '',
  residentialAddress: '',
  postCode: '',
  country: {
    code: '',
    name: 'Country',
    id: 0,
  },
  city: '',
  dateOfBirth: '',
  accountNumber: '',
  gender: '',
};

const useLevel1KycData = (t) => {
  const todaysDate = dayjs();
  const dispatch = useDispatch();
  const countriesList = useCountries();
  const firstNameRef = useRef();
  const countriesListModified = [ ...countriesList, initialState.country ];
  const [ expanded, setExpanded ] = useState(false);
  const [ userDataError, setUserDataError ] = useState({
    ...initialState,
    country: '',
  });
  const [ userData, setUserData ] = useState({
    ...initialState,
    dateOfBirth: todaysDate.subtract('18', 'year'),
  });
  const {
    kycData,
    kycIdStatus,
    levels: { LEVEL1, LEVEL2 },
    fetchStatusLoading,
  } = useSelector((state) => state.kyc);

  const handleChange = () => {
    if (!expanded) {
      firstNameRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    setExpanded((current) => !current);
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
        [ id ]: tempObj,
      }));
    } else {
      setUserData((current) => ({
        ...current,
        [ id ]: value,
      }));
    }

    if (
      id !== 'residentialAddress' &&
      id !== 'postCode' &&
      id !== 'dateOfBirth' &&
      id !== 'accountNumber' &&
      id !== 'country'
    ) {
      if (!validateLetters(value)) {
        error = t('COMMON.ONLY_ALPHABETS_ERROR');
      }
    }
    setUserDataError((current) => ({
      ...current,
      [ id ]: error,
    }));
  };

  useEffect(() => {
    let dob;
    if (!kycData?.dateOfBirth) {
      dob = todaysDate.subtract('18', 'year');
    } else {
      dob = dayjs(kycData?.dateOfBirth);
    }
    const country = countriesListModified.find((item) => item.code === kycData.country) || initialState.country;

    setUserData((prevState) => ({
      ...prevState,
      ...kycData,
      country,
      dateOfBirth: dob,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ dispatch, kycData, countriesList ]);

  const handleSubmit = () => {
    const fieldsError = {};
    let isError = false;
    if (!userData.firstName || userDataError.firstName) {
      isError = true;
      fieldsError.firstName = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.FIRST_NAME') }`;
    }
    if (!userData.lastName || userDataError.lastName) {
      isError = true;
      fieldsError.lastName = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.LAST_NAME') }`;
    }
    if (!userData?.country?.id || userDataError.country) {
      isError = true;
      fieldsError.country = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.COUNTRY') }`;
    }
    if (!userData.city || userDataError.city) {
      isError = true;
      fieldsError.city = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.CITY') }`;
    }
    if (!userData.postCode || userDataError.postCode || !validateNumber(userData.postCode)) {
      isError = true;
      fieldsError.postCode = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.POST_CODE') }`;
    }
    if (!userData.residentialAddress || userDataError.residentialAddress) {
      isError = true;
      fieldsError.residentialAddress = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.RESIDENTIAL_ADDRESS') }`;
    }
    if (!userData.gender || userDataError.gender) {
      isError = true;
      fieldsError.gender = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.GENDER') }`;
    }
    if (!userData.accountNumber || userDataError.accountNumber || !validateNumber(userData.accountNumber)) {
      isError = true;
      fieldsError.accountNumber = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.ACCOUNT_NUMBER') }`;
    }
    if (userData.dateOfBirth && (userData.dateOfBirth === 'Invalid Date' || !dayjs(userData.dateOfBirth).isValid())) {
      notify('ERROR', t('LOGIN_SIGNUP.DATE_OF_BIRTH_ERROR'));
      return;
    }
    if (isError) {
      setUserDataError({ ...initialState, country: '', ...fieldsError });
    } else {
      const modifiedUserData = { ...userData, country: userData?.country?.code };
      dispatch(
        setKycData({
          kycData: modifiedUserData,
          level: { LEVEL1: true },
        })
      );
      dispatch(updateKycDataStart(modifiedUserData));
      window.scroll({ top: 50, behavior: 'smooth' });
      handleChange();
    }
  };

  return {
    expanded,
    LEVEL1,
    LEVEL2,
    userData,
    userDataError,
    countriesListModified,
    countriesList,
    kycIdStatus,
    firstNameRef,
    fetchStatusLoading,
    handleSubmit,
    handleUserInputChange,
    handleChange,
  };
};

export default useLevel1KycData;
