const config = {
	apiGateways: {
		BASE_URL_1: `${process.env.REACT_APP_USER_API_URL}`,
	},
	SOCKET_URL: `${process.env.REACT_APP_USER_BACKEND_SOCKET_URL}`,
	META_MASK_SIGN_MESSAGE: `${process.env.REACT_APP_META_MASK_SIGN_MESSAGE}`,
	SPORTBOOK_IFRAMEID: `${process.env.REACT_APP_SPORT_IFRAME_ID}`,
	SPORTBOOK_SCRIPT_URL: `${process.env.REACT_APP_RENDER_SCRIPT_URL}`,
    REACT_APP_CHAT_URL: `${process.env.REACT_APP_CHAT_URL}`,


    /// ////////////////////////////////////////////////////

  appEnv: process.env.REACT_APP_ENV,
  baseUrl: process.env.REACT_APP_SERVER_URL,
  sportsBookBaseUrl: process.env.REACT_APP_SPORTSBOOK_API_URL,
  defaultLanguage: process.env.REACT_APP_LANGUAGE || "es",
  refUrl: process.env.REACT_APP_REFERRAL_BASE_URL || "",
  sportsIframeID: process.env.REACT_APP_SPORTS_IFRAME_ID || "",
  domainKey: process.env.REACT_APP_DOMAIN_KEY,
  pusherAppKey: process.env.REACT_APP_PUSHER_APP_KEY,
  pusherAppCluster: process.env.REACT_APP_PUSHER_APP_CLUSTER,
  awsRegion: process.env.REACT_APP_AWS_REGION,
  accessKeyId: process.env.REACT_APP_IKA,
  secretAccessKey: process.env.REACT_APP_KAS,
  sportBookSocketUrl: process.env.REACT_APP_WEBSOCKET_CHANNEL,
  eKey: process.env.REACT_APP_KE,
  socketEncryptionKey: process.env.REACT_APP_SOCKET_ENCRYPTION_KEY,
  liveMarkets: process.env.REACT_APP_DYNAMO_LIVE_MARKET || "TABLE",
  livePartialDevent:
    process.env.REACT_APP_DYNAMO_LIVE_PARTIAL_DEVENT || "TABLE",
  liveMatches: process.env.REACT_APP_DYNAMO_LIVE_MATCHES || "TABLE",
  prematchMarket: process.env.REACT_APP_DYNAMO_PREMATCH_MARKET || "TABLE",
  prematchPartialDevent:
    process.env.REACT_APP_DYNAMO_PREMATCH_PARTIAL_DEVENT || "TABLE",
  finishedEvent: process.env.REACT_APP_DYNAMO_FINISHED_EVENT || "TABLE",
  showCopyMarketId : process.env.REACT_APP_COPY_MARKET_ID_ENABLED,
  captchaKey: process.env.REACT_APP_CAPTCHA_KEY
};

export default config;
