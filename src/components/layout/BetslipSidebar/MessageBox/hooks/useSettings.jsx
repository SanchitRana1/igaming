/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateBetslipNotificationStatusStart } from '../../../../../redux-saga/betslip/betslip.redux';

const useSettings = () => {
  const betslipNotification = useSelector((state) => state.betslip.betslipNotification);
  const userData = useSelector((state) => state.user.userData);
  const { toggleNotificationStatusLoading } = useSelector((state) => state.betslip);
  const dispatch = useDispatch();
  const [openChatRule, setOpenChatRule] = useState(false);

  const toggleNotifications = (event, value) => {
    if (!toggleNotificationStatusLoading) {
      dispatch(
        updateBetslipNotificationStatusStart({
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
    betslipNotification,
    userData,
  };
};
export default useSettings;
