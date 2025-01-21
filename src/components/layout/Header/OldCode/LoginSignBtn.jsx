import { Box } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLoginModal, toggleSignUpModal } from '../../../../redux-saga/UI/UI.redux';
import { CustomSkewMainButton, CustomSkewMainDarkButton } from '../../../common-ui/CustomButtons/CustomButton';

const LoginSignBtn = () => {
  const userData = useSelector((state) => state.user.userData);
  const dispatch = useDispatch();

  const handleLoginSignupLogout = (e) => {
    if (e.target.id === 'signup') {
      dispatch(toggleSignUpModal());
    }
    if (e.target.id === 'login') {
      dispatch(toggleLoginModal());
    }
  };
  return !userData ? (
    <Box className="header-auth-btn-box">
      <Box className="btn-grp">
        <CustomSkewMainDarkButton id="login" onClick={handleLoginSignupLogout}>
          Login
        </CustomSkewMainDarkButton>
        <CustomSkewMainButton id="signup" onClick={handleLoginSignupLogout}>
          Signup
        </CustomSkewMainButton>
      </Box>
    </Box>
  ) : null;
};

export default LoginSignBtn;
