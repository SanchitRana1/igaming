import { Manager } from 'socket.io-client';
import config from '../config/app.config';

export default new Manager(config.SOCKET.BACKEND_SOCKET_URL);
