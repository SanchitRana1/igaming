import React from 'react';
import { useDispatch } from 'react-redux';
import { resetLoginSignUpForgotPassState } from '../../../redux-saga/UI/UI.redux';
import AuthModals from './AuthModals';

const Popup = () => {
  const dispatch = useDispatch();

  const toggleModal = () => {
    dispatch(resetLoginSignUpForgotPassState());
  };

  return <AuthModals toggleModal={toggleModal} />;
};

export default Popup;
