/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPlayerUnseenMessage } from '../../../../redux-saga/betslip/betslip.redux';
import useHelper from '../MessageBox/hooks/useHelper';
import { verifyIfUserIsAllowedToBetslipStart } from '../../../../redux-saga/user/user.redux';
import { setOpenBetSlip } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { setIsBetslipSidebarOpen, toggleBetslipSettings } from '../../../../redux-saga/UI/UI.redux';

const useHandleBetslipSidebar = () => {
  const dispatch = useDispatch();
  const [value, setValue] = React.useState(0);
  // const [isBetslipSidebarOpen, setIsBetslipSidebarOpened] = useState(false);
  const isBetslipSidebarOpen = useSelector((state) => state.UI.isBetslipSidebarOpen);
  const { newMessageByWS, unseenMsg } = useSelector((state) => state.betslip);
  const { replaceMentionWithValue } = useHelper();
  const { userData, canBetslip } = useSelector((state) => state.user);
  const openBetslip = useSelector((state) => state.sportsbook.betslip.openBetslip);
  const prevMessageByWS = useRef(newMessageByWS);

  useEffect(() => {
    if (openBetslip) {
      dispatch(setIsBetslipSidebarOpen(true));
      setValue(1);
    }
  }, [openBetslip]);

  useEffect(() => {
    if (!isBetslipSidebarOpen) {
      if (newMessageByWS?.message && prevMessageByWS.current !== newMessageByWS) {
        const isUserMentioned = replaceMentionWithValue(newMessageByWS?.message, true).includes(Number(userData?.id));
        if (isUserMentioned) {
          dispatch(setPlayerUnseenMessage(1));
        }
        prevMessageByWS.current = newMessageByWS;
      }
    }
  }, [newMessageByWS, dispatch, userData]);

  useEffect(() => {
    if (isBetslipSidebarOpen) {
      dispatch(setPlayerUnseenMessage(0));
      if (userData && (!canBetslip || !userData?.isBetslip)) {
        dispatch(verifyIfUserIsAllowedToBetslipStart());
      }
    }
  }, [isBetslipSidebarOpen, dispatch]);

  const handleBetslipSidebarOpen = () => {
    dispatch(setIsBetslipSidebarOpen(!isBetslipSidebarOpen));
  };
  const handleBetslipSidebarClose = () => {
    dispatch(setIsBetslipSidebarOpen(false));
    dispatch(setOpenBetSlip(false));
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSettingsModal = () => {
    dispatch(toggleBetslipSettings());
  };

  return {
    isBetslipSidebarOpen,
    value,
    handleBetslipSidebarOpen,
    handleBetslipSidebarClose,
    handleChange,
    handleSettingsModal,
    unseenMsg,
  };
};

export default useHandleBetslipSidebar;
