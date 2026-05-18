/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateChatNotificationStatusStart } from '../../../../../redux-saga/chatbox/chatbox.redux';

const useSettings = () => {
  const chatNotification = useSelector((state) => state.chatbox.chatNotification);
  const userData = useSelector((state) => state.user.userData);
  const { toggleNotificationStatusLoading } = useSelector((state) => state.chatbox);
  const dispatch = useDispatch();
  const [openChatRule, setOpenChatRule] = useState(false);

  const toggleNotifications = (event, value) => {
    if (!toggleNotificationStatusLoading) {
      dispatch(
        updateChatNotificationStatusStart({
          status: value,
        })
      );
    }
  };

  const handleChatRules = () => {
    setOpenChatRule((s) => !s);
  };

  return {
    handleChatRules,
    openChatRule,
    toggleNotificationStatusLoading,
    toggleNotifications,
    chatNotification,
    userData,
  };
};
export default useSettings;
