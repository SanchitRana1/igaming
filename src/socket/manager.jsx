import config from "config/app.config";
import { Manager } from "socket.io-client";

export default new Manager(config.SOCKET_URL);
