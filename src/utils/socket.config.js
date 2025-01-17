// import { io } from 'socket.io-client';
// import config from '../config/app.config';

export const prematchNamespace = 'pre-match';
export const livematchNamespace = 'live-match';

export const dashboardPreMatchEvent = `/${ prematchNamespace }/preMatChangeUpdate/dashboard`;

export const dashboardLiveMatchEvent = `/${ livematchNamespace }/changeStatus/dashboard`;

export const topDashboardPreMatchEvent = `/${ prematchNamespace }/preMatChangeUpdate/top`;

export const topDashboardLiveMatchEvent = `/${ livematchNamespace }/changeStatus/top`;

export const preMatchSingleEvent = `/${ prematchNamespace }/preMatChangeUpdate`;

export const liveMatchSingleEvent = `/${ livematchNamespace }/changeStatus`;

export const betslipPreMatchEvent = `/${ prematchNamespace }/preMatChangeUpdate/betslip`;

export const betslipLiveMatchEvent = `/${ livematchNamespace }/changeStatus/betslip`;

export const sponserPreMatchEvent = `/${ prematchNamespace }/preMatChangeUpdate/sponsored`;

export const sponserLiveMatchEvent = `/${ livematchNamespace }/changeStatus/sponsored`;

export const sponserBetslipPreMatchEvent = `/${ prematchNamespace }/preMatChangeUpdate/betslipSponsored`;

export const sponserBetslipLiveMatchEvent = `/${ livematchNamespace }/changeStatus/betslipSponsored`;

// socket instances
// export const preLiveSocket = io(`${ config.SPORTSBOOK_SOCKET_URL }/public/${ prematchNamespace }`, {
//   forceNew: false,
//   transports: [ "websocket" ],
//   multiplex: false
// });

// export const liveSocket = io(`${ config.SPORTSBOOK_SOCKET_URL }/public/${ livematchNamespace }`, {
//   forceNew: false,
//   transports: [ "websocket" ],
//   multiplex: false
// });
