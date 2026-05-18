import Decimal from 'decimal.js-light';
/* eslint-disable array-bracket-spacing */
/* ==========================================================================
LocalStorage / Cookie data
========================================================================== */
export const TOKEN = 'AccessToken';
export const LANGUAGE = 'local_language';
export const WALLETSETTING = 'operator_walletSetting';
export const CHAT = 'chat';
export const LIVE_DATA = 'liveData';
export const SHOW_SIDE_NAV = 'showSideNav';
export const PROVIDER_ID = 'providerId';
export const METAMASK_ID = 'isMetaLinked';

/* ==========================================================================
  HTTP Method Types
========================================================================== */
export const METHOD_TYPES = Object.freeze({
  get: 'get',
  post: 'post',
  put: 'put',
  delete: 'delete',
  patch: 'patch',
});

/* ==========================================================================
  Loader Types
========================================================================== */
export const LOADER_HANDLER_TYPES = Object.freeze({
  page: 'pageLoader',
  submit: 'submitButtonLoader',
  table: 'tableLoader',
  content: 'contentLoader',
});

export const DATE_FORMAT = 'DD/MM/YYYY';
export const TRANSACTION_LIMIT = 10;
export const VIEW_ALL_DISPLAY_GAME_LIMIT = 24;
export const GAME_SLIDER_SLIDES_LIMIT = 20;
export const FEATURED_GAME_SLIDER_SLIDES_LIMIT = 20;
export const FILTER_TRANSACTION_TYPE = {
  bet: 'TRANSACTION.BET',
  win: 'TRANSACTION.WIN',
  // refund: 'TRANSACTION.REFUND',
  all: 'TRANSACTION.ALL',
  rollback: 'TRANSACTION.ROLLBACK',
  // prerollback: 'TRANSACTION.PREROLLBACK',
};
export const CHECK_IN_FLOWNAME = {
  ID_SELFIE: 'getid-doc-selfie-liveness',
  POA: 'getid-poa',
  SOF: 'getid-bank',
};
export const CHECK_IN_FLOW_NAME = {
  LEVEL2: { id: 'LEVEL2', flow: 'getid-doc-selfie-liveness', key: 'level2_application_id' },
  LEVEL3: { id: 'LEVEL3', flow: 'getid-doc-selfie-liveness', key: 'level2_application_id' },
  LEVEL4: { id: 'LEVEL4', flow: 'getid-poa', key: 'level4_application_id' },
  LEVEL5: { id: 'LEVEL5', flow: 'getid-bank', key: 'level5_application_id' },
};
export const PREVENT_SYMBOLS = ['e', 'E', '+', '-'];
export const oddsFormats = ['Decimal', 'American', 'Fractional'];
export const GENDER_TYPES = {
  male: 'male',
  female: 'female',
};
// export const KYC_STATUS = {
//   PENDING: 'pending',
//   APPROVED: 'approved',
//   REJECTED: 'rejected',
//   REQUESTED: 'requested',
//   RE_REQUESTED: 'rerequested',
//   VERIFIED: 'verified',
//   DECLINED: 'decline', // TODO: to check if this is a valid status
//   NOT_STARTED: 'not started',
// };
export const ACCEPTED_LIVE_CHAT_FILE_FORMATS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.gif',
  '.mov',
  '.mp4',
  '.heic',
  '.oga',
  '.ogg',
  '.dng',
  '.pdf',
  '.txt',
  '.docx',
  '.xlsx',
  '.csv',
];

export const ACCEPTED_PROFILE_IMAGE_FORMATS = ['.png', '.jpg', '.jpeg', '.webp', '.svg'];
export const MAX_PROFILE_IMAGE_SIZE = new Decimal(1024).times(1024);

export const TWO_COLUMN_MARKET_ID = [
  5, 16, 18, 30, 33, 34, 55, 66, 68, 90, 19, 20, 69, 70, 72, 73, 88, 91, 92, 36, 187, 188, 189, 190, 201, 202, 223, 225,
  219, 227, 228, 232, 236, 292, 540, 541, 542, 545, 546, 615, 756, 757, 854, 858, 855, 859, 1055, 2220, 2120, 2121, 258,
  260, 261, 276, 277, 278, 288, 1041, 1042, 1043, 1044, 1045, 1046, 1047, 1048, 1067, 1120, 1121, 1122, 1040, 186,
];

export const UNDER_OVER_PAIR_MARKET_ID = [
  18, 33, 68, 90, 19, 20, 36, 39, 69, 70, 72, 73, 91, 92, 189, 190, 191, 204, 225, 227, 228, 232, 236, 548, 615, 756,
  757, 854, 858, 855, 859, 2034, 2220, 2120, 2121,
];

export const TOURNAMENT_FILTER_MATCHES_LIMIT = 12;

export const ODDS_FORMAT = {
  US: 'US',
  UK: 'UK',
  EU: 'EU',
};

export const BET_FILTER = {
  IN_GAME: 'in_game',
  CASHOUT: 'cashout',
  WON: 'won',
  LOST: 'lost',
  CANCELLED: 'cancelled',
  REFUNDED: 'refund',
  OTHERS: 'others',
  SETTLED: 'settled',
};

export const BET_STATUS = {
  in_game: 'In game',
  cashout: 'Cashout',
  won: 'Won',
  lost: 'Lost',
  cancelled: 'Cancelled',
  refund: 'Refunded',
  half_won: 'Half Won',
  half_lost: 'Half Lost',
};

export const DATE_FILTER = {
  ALL: { val: 'ALL', name: 'SBhome.ALL' },
  TODAY: { val: 'TODAY', name: 'SBhome.TODAY' },
  FOR_WEEK: { val: 'FOR_WEEK', name: 'SBhome.FOR_WEEK' },
  FOR_MONTH: { val: 'FOR_MONTH', name: 'SBhome.FOR_MONTH' },
};

export const FILTER_TRANSACTION_TYPE_UNDER_PAYMENTS = {
  credit: 'TRANSACTION.CREDIT',
  debit: 'TRANSACTION.DEBIT',
};

export const FILTER_TRANSACTION_STATUS_UNDER_PAYMENTS = {
  pending: 'TRANSACTION.PENDING',
  completed: 'TRANSACTION.COMPLETED',
  rejected: 'TRANSACTION.REJECTED',
  declined: 'TRANSACTION.DECLINED',
  processing: 'TRANSACTION.PROCESSING',
};

export const FILTER_TRANSACTION_MODES_UNDER_PAYMENTS = {
  1: 'TRANSACTION.COINPAID',
  0: 'TRANSACTION.ADMIN',
  2: 'TRANSACTION.BONUS',
  3: 'TRANSACTION.AFFILIATE',
};
export const BET_SETTLEMENT_STATUS = {
  1: 'Won',
  0: 'Lost',
  '-1': 'Cancel',
  3: 'Refund',
  4: 'Half lost',
  5: 'Half won',
  null: 'In game',
  7: 'Cashout',
};

export const MY_BETS_TRANSACTION_LIMIT = 12;

export const CURRENCY_SYMBOL = {
  USD: '$',
  EUR: '€',
};

export const SPORT_ID_DRAW_OUTCOME = ['sr:sport:1', 'sr:sport:2', 'sr:sport:3'];

export const EXCHANGE_RATE_POLLING_TIME = 5000 * 60;

export const KYC_STATUS = {
  0: 'pending',
  1: 'submitted',
  2: 'approved',
  3: 'declined',
  4: 'resubmission',
};

export const getKYCStatus = (t) => ({
  0: t('kycPending'),
  1: t('kycSubmitted'),
  2: t('kycApproved'),
  3: t('kycDeclined'),
  4: t('kycResubmission'),
});
