/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPinnedMsgStart, setPlayerUnseenMessage } from '../../../../redux-saga/chatbox/chatbox.redux';
import useHelper from '../MessageBox/hooks/useHelper';
import { verifyIfUserIsAllowedToChatStart } from '../../../../redux-saga/user/user.redux';
import { setOpenBetSlip } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { setIsChatBoxOpen, toggleBetslipSettings } from '../../../../redux-saga/UI/UI.redux';

const useHandleChatbox = () => {
  const dispatch = useDispatch();
  const [value, setValue] = React.useState(0);
  // const [isChatBoxOpen, setIsChatBoxOpened] = useState(false);
  const isChatBoxOpen = useSelector((state) => state.UI.isChatBoxOpen);
  const { newMessageByWS, unseenMsg } = useSelector((state) => state.chatbox);
  const { replaceMentionWithValue } = useHelper();
  const { userData, canChat } = useSelector((state) => state.user);
  const openBetslip = useSelector((state) => state.sportsbook.betslip.openBetslip);
  const prevMessageByWS = useRef(newMessageByWS);

  useEffect(() => {
    dispatch(getPinnedMsgStart());
  }, [dispatch]);

  useEffect(() => {
    if (openBetslip) {
      dispatch(setIsChatBoxOpen(true));
      setValue(1);
    }
  }, [openBetslip]);

  useEffect(() => {
    if (!isChatBoxOpen) {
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
    if (isChatBoxOpen) {
      dispatch(setPlayerUnseenMessage(0));
      if (userData && (!canChat || !userData?.isChat)) {
        dispatch(verifyIfUserIsAllowedToChatStart());
      }
    }
  }, [isChatBoxOpen, dispatch]);

  const handleChatboxOpen = () => {
    dispatch(setIsChatBoxOpen(!isChatBoxOpen));
  };
  const handleChatboxClose = () => {
    dispatch(setIsChatBoxOpen(false));
    dispatch(setOpenBetSlip(false));
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSettingsModal = () => {
    dispatch(toggleBetslipSettings());
  };

  return {
    isChatBoxOpen,
    value,
    handleChatboxOpen,
    handleChatboxClose,
    handleChange,
    handleSettingsModal,
    unseenMsg,
  };
};

export default useHandleChatbox;
