/* eslint-disable array-bracket-spacing */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDataStart, getUserWalletsStart, startPoll } from '../../../../redux-saga/user/user.redux';
import LoginSignBtn from './LoginSignBtn';
import UserNavHeader from './UserNavHeader';
import {
  getChatFileValidationStart,
  getPreviousChatsStart,
  startChatPoll,
  getChatRulesStart,
} from '../../../../redux-saga/chatbox/chatbox.redux';
import { startLiveBetsPoll } from '../../../../redux-saga/casino/casinoBets/casinoBets.redux';
import { getBannerListStart } from '../../../../redux-saga/banner/banner.redux';
import { startMtsPolling } from '../../../../redux-saga/sportsbook/mts/mts.redux';
import { getValidationDetailsStart } from '../../../../redux-saga/coinspaidPayments/coinspaid.redux';
import { EXCHANGE_RATE_POLLING_TIME } from '../../../../constants';
import { getSettingtart } from '../../../../redux-saga/sportsbook/setting/setting.redux';

const BtnWrapper = ({ toggleDrawer = null }) => {
  const dispatch = useDispatch();
  const { userData, loading, isLoggedIn } = useSelector((state) => state.user);

  useEffect(() => {
    if (isLoggedIn && !userData) {
      dispatch(getUserDataStart({ userLoading: true }));
    }
    dispatch(getPreviousChatsStart());
    dispatch(startChatPoll());
    dispatch(getChatRulesStart());
    dispatch(startLiveBetsPoll());
    dispatch(getBannerListStart());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  useEffect(() => {
    let interval = 0;
    if (userData && isLoggedIn) {
      dispatch(startMtsPolling({ userId: userData?.id }));
      dispatch(startPoll(userData?.id));
      dispatch(getChatFileValidationStart());
      dispatch(getUserWalletsStart());
      dispatch(getValidationDetailsStart());

      interval = setInterval(() => {
        dispatch(getUserWalletsStart({ polling: true }));
      }, EXCHANGE_RATE_POLLING_TIME);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [dispatch, userData, isLoggedIn]);

  useEffect(() => {
    dispatch(getSettingtart());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  return (
    <>
      {!loading && !userData && <LoginSignBtn />}
      {userData && <UserNavHeader toggleDrawer={toggleDrawer} userData={userData} />}
    </>
  );
};

export default BtnWrapper;
