import { Manager } from 'socket.io-client';
import customParser from 'socket.io-msgpack-parser';
import config from '../config/app.config';
// import { livematchNamespace } from './socket.config';
import { makeConnection } from '../helpers/sportsbook-redux-saga-helper';
import { getAuthToken } from './tokenOps';

export class SocketOps {
  constructor() {
    this.preSocket = null;
    this.liveSocket = null;
    this.socket = null;
    this.codec = null;
    this.manager = null;
    this.privateManager = null;
  }

  // get getPreSocket() {
  //   if (!this.preSocket) {
  //     this.preSocket = makeConnection(`${ config.SPORTSBOOK_SOCKET_URL }/public`);
  //   }
  //   return this.preSocket;
  // }

  // get getLiveSocket() {
  //   if (!this.preSocket) {
  //     this.preSocket = makeConnection(`${ config.SPORTSBOOK_SOCKET_URL }/public/${ livematchNamespace }`);
  //   }
  //   return this.preSocket;
  // }

  get getSportsSocket() {
    if (!this.socket) {
      this.socket = makeConnection({
        url: `${config.SPORTSBOOK_SOCKET_URL}/public`,
        reconnectionAttempts: 10,
        forceNew: true,
        multiplex: false,
        transportWebsocket: true,
      });
    }
    return this.socket;
  }

  getSocketManager(url) {
    if (!this.manager) {
      this.manager = new Manager(url, {
        // parser: customParser,
        reconnectionAttempts: 10,
        reconnectionDelay: 5000,
        transports: ['websocket'], // <-- FIX
        upgrade: false,
      });
    }
    return this.manager;
  }

  getSocketPrivateManager(url) {
    if (!this.privateManager) {
      const token = getAuthToken();
      this.privateManager = new Manager(url, {
        reconnectionAttempts: 10,
        reconnectionDelay: 5000,
        transportOptions: {
          polling: {
            extraHeaders: {
              'access-token': token,
            },
          },
          websocket: {
            extraHeaders: {
              'access-token': token,
            },
          },
        },
        parser: customParser,
      });
    }
    return this.privateManager;
  }
}

const socketOps = new SocketOps();
export default socketOps;
