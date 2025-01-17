/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import { useRef, useState } from 'react';
import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import {
  validateEmail,
  validateLetters,
  validatePassword,
  userIs18Plus,
  validateUsername,
} from '../../../../utils/formValidation';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import { signUpStart } from '../../../../redux-saga/auth/auth.redux';
import notify from '../../../../helpers/notify.helpers';
import useCountries from '../../../../hooks/useCountries';

const signupErrorInitialState = {
  email: '',
  firstName: '',
  lastName: '',
  userName: '',
  country: '',
  dateOfBirth: '',
  password: '',
  confirmPassword: '',
  is18YearOld: '',
  termsConditions: '',
  captcha: '',
};

const useCreateUser = (t) => {
  const location = useLocation();
  const recaptcha = useRef();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('aff') || '';
  const todaysDate = dayjs();
  const maxDate = dayjs(todaysDate).subtract(18, 'year');
  const dispatch = useDispatch();
  const signupLoading = useSelector((state) => state.auth.signupLoading);
  const countriesList = useCountries();
  const [userDataError, setUserDataError] = useState(signupErrorInitialState);
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const [userData, setUserData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    userName: '',
    country: '',
    dateOfBirth: todaysDate.subtract('18', 'year'),
    password: '',
    confirmPassword: '',
    is18YearOld: false,
    termsConditions: false,
    code: token,
  });

  const handleUserInputChange = (e) => {
    const { id, checked, value, name } = e.target;
    let error = '';
    const userValue = id === 'is18YearOld' || id === 'termsConditions' ? checked : value;
    setUserData((current) => ({
      ...current,
      [id || name]: userValue,
    }));
    if (id === 'firstName' || id === 'lastName') {
      if (!validateLetters(value)) {
        error = t('COMMON.ONLY_ALPHABETS_ERROR');
      }
    }
    setUserDataError((current) => ({
      ...current,
      [id || name]: error,
    }));
  };

  const handleDateChange = (newValue) => {
    setUserData((current) => ({
      ...current,
      dateOfBirth: newValue,
    }));
    if (!userIs18Plus(newValue)) {
      setUserDataError((current) => ({
        ...current,
        dateOfBirth: t('COMMON.AGE_VALIDATION_ERROR'),
      }));
    } else {
      setUserDataError((current) => ({
        ...current,
        dateOfBirth: '',
      }));
    }
  };

  const handleUserOnBlur = (e) => {
    const { value, id } = e.target;
    const isValueEmpty = !value || !value.trim();
    let errorMsg = '';
    switch (id) {
      case 'firstName':
        if (isValueEmpty) {
          errorMsg = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.FIRST_NAME')}`;
        }
        if (value?.length < 4 || value.length > 20) {
          errorMsg = t('COMMON.MIN_MAX_LENGTH_ERRROR');
        }
        if (!validateLetters(value)) {
          errorMsg = t('COMMON.ONLY_ALPHABETS_ERROR');
        }
        break;
      case 'lastName':
        if (isValueEmpty) {
          errorMsg = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.LAST_NAME')}`;
        }
        if (value?.length < 4 || value.length > 20) {
          errorMsg = t('COMMON.MIN_MAX_LENGTH_ERRROR');
        }
        if (!validateLetters(value)) {
          errorMsg = t('COMMON.ONLY_ALPHABETS_ERROR');
        }
        break;
      case 'userName':
        if (isValueEmpty) {
          errorMsg = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.USERNAME')}`;
        }
        if (!validateUsername(value)) {
          errorMsg = t('COMMON.INVALID_USERNAME');
        }
        if (value?.length < 4 || value.length > 20) {
          errorMsg = t('COMMON.MIN_MAX_LENGTH_ERRROR');
        }
        break;
      case 'dateOfBirth':
        if (!userIs18Plus(value)) {
          errorMsg = t('COMMON.AGE_VALIDATION_ERROR');
        }
        break;
      // case 'country':
      //   if (isValueEmpty) {
      //     errorMsg = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.COUNTRY')}`;
      //   }
      //   break;
      case 'email':
        if (isValueEmpty || !validateEmail(value)) {
          errorMsg = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.EMAIL_ADDRESS')}`;
        }
        break;
      case 'password':
        if (!validatePassword(value)) {
          errorMsg = t('COMMON.PASSWORD_VALIDATION');
        }
        break;
      case 'confirmPassword':
        if (isValueEmpty) {
          errorMsg = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.CONFIRM_PASSWORD')}`;
        }
        if (userData.password !== value) {
          errorMsg = t('COMMON.PASSWORD_MATCH_VALIDATION');
        }
        break;
      default:
        errorMsg = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.SOME_VALUE')}`;
        break;
    }
    setUserDataError((current) => ({
      ...current,
      [id]: errorMsg,
    }));
  };

  const handleSignUpBtn = (e) => {
    e.preventDefault();
    const fieldsError = {};
    const captcha = recaptcha.current.getValue();

    let isError = false;
    if (!userData.email || userDataError.email) {
      isError = true;
      fieldsError.email = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.EMAIL_ADDRESS')}`;
    }
    if (!userData.firstName || userDataError.firstName) {
      isError = true;
      fieldsError.firstName = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.FIRST_NAME')}`;
    }
    if (!userData.lastName || userDataError.lastName) {
      isError = true;
      fieldsError.lastName = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.LAST_NAME')}`;
    }
    if (!userData.userName || userDataError.userName) {
      isError = true;
      fieldsError.userName = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.USERNAME')}`;
    }
    if (!userData.country || userDataError.country) {
      isError = true;
      fieldsError.country = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.COUNTRY')}`;
    }
    if (!userData.password || userDataError.password) {
      isError = true;
      fieldsError.password = t('COMMON.PASSWORD_VALIDATION');
    }
    if (!userData.confirmPassword || userDataError.confirmPassword) {
      isError = true;
      if (userData.password !== userData.confirmPassword) {
        fieldsError.confirmPassword = t('COMMON.PASSWORD_MATCH_VALIDATION');
      } else {
        fieldsError.confirmPassword = `${t('COMMON.PLEASE_ENTER')} ${t('COMMON.CONFIRM_PASSWORD')}`;
      }
    }
    if (!userData.is18YearOld || userDataError.is18YearOld) {
      isError = true;
      fieldsError.is18YearOld = t('COMMON.ACCEPT_CONDITION');
    }
    if (!userData.termsConditions || userDataError.termsConditions) {
      isError = true;
      fieldsError.termsConditions = t('COMMON.ACCEPT_CONDITION');
    }
    if (userData.dateOfBirth && (userData.dateOfBirth === 'Invalid Date' || !dayjs(userData.dateOfBirth).isValid())) {
      notify('ERROR', t('LOGIN_SIGNUP.DATE_OF_BIRTH_ERROR'));
      return;
    }
    if (!captcha) {
      isError = true;
      fieldsError.captcha = 'Please verify the reCAPTCHA!';
    }
    if (isError) {
      setUserDataError({ ...signupErrorInitialState, ...fieldsError });
    } else {
      dispatch(
        signUpStart({
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          password: window.btoa(userData.password),
          username: userData.userName,
          dateOfBirth: userData.dateOfBirth,
          confirmPassword: window.btoa(userData.confirmPassword),
          country: userData.country,
          code: userData.code,
          captcha,
        })
      );
    }
  };

  const handleClickShowPassword = (type) => {
    setShowPassword((current) => ({ ...current, [type]: !current[type] }));
  };
  const handleLogin = () => {
    dispatch(toggleLoginModal());
  };
  const handleCaptchaOnChange = (value) => {
    setUserDataError((current) => ({ ...current, captcha: value ? '' : userDataError.captcha }));
  };

  return {
    userData,
    userDataError,
    todaysDate,
    showPassword,
    signupLoading,
    maxDate,
    countriesList,
    recaptcha,
    handleUserInputChange,
    handleUserOnBlur,
    handleDateChange,
    handleSignUpBtn,
    handleClickShowPassword,
    handleLogin,
    handleCaptchaOnChange,
  };
};

export default useCreateUser;
