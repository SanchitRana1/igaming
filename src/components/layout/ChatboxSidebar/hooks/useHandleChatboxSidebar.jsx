/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPlayerUnseenMessage } from '../../../../redux-saga/chatbox/chatbox.redux';
import useHelper from '../MessageBox/hooks/useHelper';
import { verifyIfUserIsAllowedToChatboxStart } from '../../../../redux-saga/user/user.redux';
import { setOpenChatbox } from '../../../../redux-saga/sportsbook/chatbox/chatbox.redux';
import { setIsChatboxSidebarOpen, toggleChatboxSettings } from '../../../../redux-saga/UI/UI.redux';

const useHandleChatboxSidebar = () => {
  const dispatch = useDispatch();
  const [value, setValue] = React.useState(0);

  // const [isChatboxSidebarOpen, setIsChatboxSidebarOpened] = useState(false);

  const isChatboxSidebarOpen = useSelector((state) => state.UI?.isChatboxSidebarOpen);

  // ✅ SAFE destructuring (FIX)
  const { newMessageByWS = null, unseenMsg = 0 } = useSelector((state) => state.chatbox || {});

  const { replaceMentionWithValue } = useHelper();

  const { userData = null, canChatbox = false } = useSelector((state) => state.user || {});

  const openChatbox = useSelector((state) => state.sportsbook?.chatbox?.openChatbox);

  const prevMessageByWS = useRef(newMessageByWS);

  useEffect(() => {
    if (openChatbox) {
      dispatch(setIsChatboxSidebarOpen(true));
      setValue(1);
    }
  }, [openChatbox]);

  useEffect(() => {
    if (!isChatboxSidebarOpen) {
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
    if (isChatboxSidebarOpen) {
      dispatch(setPlayerUnseenMessage(0));

      if (userData && (!canChatbox || !userData?.isChatbox)) {
        dispatch(verifyIfUserIsAllowedToChatboxStart());
      }
    }
  }, [isChatboxSidebarOpen, dispatch]);

  const handleChatboxSidebarOpen = () => {
    dispatch(setIsChatboxSidebarOpen(!isChatboxSidebarOpen));
  };

  const handleChatboxSidebarClose = () => {
    dispatch(setIsChatboxSidebarOpen(false));
    dispatch(setOpenChatbox(false));
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSettingsModal = () => {
    dispatch(toggleChatboxSettings());
  };

  return {
    isChatboxSidebarOpen,
    value,
    handleChatboxSidebarOpen,
    handleChatboxSidebarClose,
    handleChange,
    handleSettingsModal,
    unseenMsg,
  };
};

export default useHandleChatboxSidebar;
