import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import { forgotPasswordStart, resetAuthErrorSuccess } from '../../../../redux-saga/auth/auth.redux';
import { validateEmail } from '../../../../utils/formValidation';

const useForgotPasswordSubmit = (t) => {
  const dispatch = useDispatch();
  const [ userDataError, setUserDataError ] = useState('');
  const [ userData, setUserData ] = useState('');
  const [ emailSent, setEmailSent ] = useState();
  const { success, forgotLoading } = useSelector((state) => state.auth);

  const handleUserInputChange = (e) => {
    const { value } = e.target;
    setUserData(value);
    setUserDataError('');
  };

  const handleUserOnBlur = (e) => {
    const { value } = e.target;
    const isValueEmpty = !value || !value.trim();
    const errorMsg = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.EMAIL_ADDRESS') }`;

    if (isValueEmpty || !validateEmail(value)) {
      setUserDataError(errorMsg);
    }
  };

  const handleLogin = () => {
    dispatch(toggleLoginModal());
  };

  const handleSubmitBtn = (e) => {
    e.preventDefault();
    let fieldsError = '';
    let isError = false;
    if (!userData || userDataError) {
      isError = true;
      fieldsError = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.EMAIL_ADDRESS') }`;
    }
    if (isError) {
      setUserDataError(fieldsError);
    } else {
      dispatch(
        forgotPasswordStart({
          email: userData,
        })
      );
    }
  };

  useEffect(() => {
    if (success === 'FORGOT_PASSWORD') {
      setEmailSent(true);
      dispatch(resetAuthErrorSuccess());
    }
  }, [ success, dispatch ]);

  return {
    userData,
    userDataError,
    forgotLoading,
    emailSent,
    handleLogin,
    handleUserInputChange,
    handleUserOnBlur,
    handleSubmitBtn,
  };
};

export default useForgotPasswordSubmit;
