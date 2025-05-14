import config from '../config/app.config';
import socketOps from '../utils/SocketOps';

let sportsbookManger = null;
const sportsbookSocketInstance = () => {
  if (!sportsbookManger) {
    const manager = socketOps.getSocketManager(config.SOCKET.SPORTSBOOK_SOCKET_URL);
    const socket = manager.socket('/public');
    sportsbookManger = socket;
  }
  return sportsbookManger;
};

export default sportsbookSocketInstance;
