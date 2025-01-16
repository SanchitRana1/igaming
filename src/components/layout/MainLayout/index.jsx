/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutWithoutApiCallStart } from '../../../redux-saga/auth/auth.redux';
// import { toggleLoginModal } from "../../../redux-saga/UI/UI.redux";

const MainLayout = ({ children }) => {
  const dispatch = useDispatch();
  const { success } = useSelector((state) => state.auth);
  const [ unAuthorized, setUnAuthorized ] = useState(localStorage.getItem('unAuthorized') || '');

  useEffect(() => {
    const intervalId = setInterval(() => {
      const value = localStorage.getItem('unAuthorized');
      if (value === '401' && success === '') {
        dispatch(logoutWithoutApiCallStart());
        // dispatch(toggleLoginModal(true))
      }
      setUnAuthorized(value);
    }, 1000); // Check every second, adjust the interval as needed

    return () => clearInterval(intervalId); // Cleanup the interval on component unmount
  }, [ unAuthorized, success ]);

  // useEffect(() => {
  //   const handleUnauthorized = () => {
  //       setUnauthorized(true);
  //       dispatch(logoutStart());
  //       toggleLoginModal(true)
  //   };

  //   // Add event listener for custom event
  //   window.addEventListener('unauthorizedError', handleUnauthorized);

  //   // Cleanup the event listener on unmount
  //   return () => {
  //       window.removeEventListener('unauthorizedError', handleUnauthorized);
  //   };
  // }, [ dispatch ]);
  return children;
};

export default MainLayout;
