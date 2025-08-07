import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import notify from '../../../helpers/notify.helpers';
import { resetMtsMsg } from '../../../redux-saga/sportsbook/mts/mts.redux';
import MtsToastIcon from './MtsToastIcon';
import socketOps from '../../../utils/SocketOps';
import config from '../../../config/app.config';
import { setConnectionStatus } from '../../../redux-saga/sportsbook/setting/setting.redux';
import { disableBets } from '../../../redux-saga/sportsbook/betslip/betslip.redux';

const MtsToast = () => {
  const mtsMsg = useSelector((state) => state.sportsbook.mts.mtsMsg);
  const dispatch = useDispatch();
  useEffect(() => {
    if (mtsMsg) {
      notify('INFO', mtsMsg || '', 'top-center', { icon: MtsToastIcon });
      dispatch(resetMtsMsg());
    }
  }, [mtsMsg, dispatch]);

  useEffect(() => {
    const manager = socketOps.getSocketManager(config.SOCKET.BACKEND_SOCKET_URL);
    const socket = manager.socket('/public');
    console.log('MtsToast socket', socket);
    const handler = (data) => {
      // eslint-disable-next-line no-debugger
      console.log('MtsToast socket feed-status', socket);

      const connection = data?.connection;
      dispatch(setConnectionStatus(connection === 'open'));
      if (connection !== 'open') {
        dispatch(disableBets());
      }
    };
    socket.on('feed-status', handler);
    return () => {
      socket.off('feed-status', () => {});
    };
  }, [dispatch]);

  return null;
};

export default MtsToast;
