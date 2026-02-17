import { lazy } from 'react';
import { ROUTE_PATHS, SPORT_ROUTES } from './routesPath';
// const Rewards = lazy(() => import('../pages/Rewards'));
// const Settings = lazy(() => import('../pages/Account/Settings'));
const Transactions = lazy(() => import('@page/Transactions'));
const Affiliate = lazy(() => import('@page/Affiliate'));
// const Challenges = lazy(() => import('@page/Challenges'));
const VIP = lazy(() => import('@page/VIP'));
// const WeeklyRaces = lazy(() => import('@page/Races/WeeklyRaces'));
// const MonthlyRaces = lazy(() => import('@page/Races/MonthlyRaces'));

const Profile = lazy(() => import('@page/Profile'));
const Wallets = lazy(() => import('@page/Wallets'));
const GameContainer = lazy(() => import('@page/Casino/Home/components/GameContainer'));
const Favorites = lazy(() => import('@page/Casino/Favorites'));
const Recents = lazy(() => import('@page/Casino/Recents'));
const CasinoHome = lazy(() => import('@page/Casino/Home'));
const Home = lazy(() => import('@page/Home'));
const Promotions = lazy(() => import('@page/Promotions'));
const PromotionsContent = lazy(() => import('@page/Promotions/components/PromotionContent'));

// const Races = lazy(() => import('@page/Races'));
const Notifications = lazy(() => import('@page/Notifications'));
// const TwitchAuth = lazy(() => import('@page/TwitchAuth'));
const Cms = lazy(() => import('@page/Cms'));
// const SportBook = lazy(() => import('@page/Sportsbook/Home'));
// const SportsbookMarkets = lazy(() => import('@page/Sportsbook/SportsbookMarkets'));
const SportBookHome = lazy(() => import('../components/layout/SportsBookLayout'));
const VerifyEmail = lazy(() => import('@page/Auth/Signup/components/emailVerify'));
const ResetForgetPassword = lazy(() => import('@page/Auth/ForgetPassword/ResetForgetPassword'));
const ViewAll = lazy(() => import('@page/ViewAll'));
const ViewAllProviderGames = lazy(() => import('@page/ViewAllProviderGames'));
// const Referral = lazy(() => import('@page/Referrals'));
// const ResponsibleGambling = lazy(() => import('@page/ResponsibleGambling/index'));
const SingleEvent = lazy(() => import('../pages/Sportsbook/SingleEvent'));
const SportsEvent = lazy(() => import('../pages/Sportsbook/SportsEvent'));
const LiveEvent = lazy(() => import('../pages/Sportsbook/LiveEventPage'));
const PrematchEvent = lazy(() => import('../pages/Sportsbook/PrematchEventPage'));
const MyBets = lazy(() => import('../pages/Sportsbook/MyBets'));
const Leaderboard = lazy(() => import('@page/Leaderboard'));
const StreamerLeaderboard = lazy(() => import('@page/StreamerLeaderboard'));
// || process.env.NODE_ENV;

// const LoyaltyBonus = lazy(() => import('pages/Loyalty/index'));
// const PromotionsPage = lazy(
// 	() => import('pages/Promotions/components/PromotionsPage')
// );
// const ComingSoonPage = lazy(() => import('@page/ComingSoon'));

const routesList = [
  {
    path: ROUTE_PATHS.CASINO,
    component: CasinoHome,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.HOME,
    showHeader: true,
    showFooter: true,
    component: Home,
  },

  {
    path: ROUTE_PATHS.RESET_PASSWORD,
    component: ResetForgetPassword,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.CASINO_PLAYGAME,
    component: GameContainer,
    showHeader: true,
    showFooter: true,
  },
  // {
  //   path: ROUTE_PATHS.SEND_RESET_LINK,
  //   component: ResetPassword,
  //   showHeader: true,
  //   showFooter: true,
  // },
  {
    path: ROUTE_PATHS.GAME_CATAGORY,
    component: ViewAll,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.ACCOUNT_DEPOSIT,
    component: Home,
    isPrivate: true,
    showHeader: true,
    showFooter: true,
  },

  {
    path: ROUTE_PATHS.PROMOTION,
    component: Promotions,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },

  {
    path: ROUTE_PATHS.PROMOTIONCONTENT,
    component: PromotionsContent,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.CMS,
    component: Cms,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  // {
  //   path: ROUTE_PATHS.COMINGSOON,
  //   component: ComingSoonPage,
  //   isPrivate: false,
  //   showHeader: true,
  //   showFooter: true,
  // },
  {
    path: ROUTE_PATHS.CASINO_FAVOURITES,
    component: Favorites,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.CASINO_RECENTS,
    component: Recents,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },

  {
    path: ROUTE_PATHS.VIEW_ALL_PAGE,
    component: ViewAll,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
  },

  {
    path: ROUTE_PATHS.VIEW_ALL_PROVIDER_GAMES,
    component: ViewAllProviderGames,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
  },
  // {
  //   path: ROUTE_PATHS.CASINO_RECENTS,
  //   component: Recents,
  //   showHeader: false,
  //   showFooter: false,
  // },
  {
    path: ROUTE_PATHS.REWARDS,
    component: lazy(() => import('@page/Rewards')),
    // isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.AFFILIATE,
    component: Affiliate,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
  },
  // {
  //   path: ROUTE_PATHS.CHALLENGES,
  //   component: Challenges,
  //   isPrivate: false,
  //   showHeader: false,
  //   showFooter: false,
  // },
  {
    path: ROUTE_PATHS.VIP,
    component: VIP,
    // isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  // {
  //   path: ROUTE_PATHS.WEEKLYRACES,
  //   component: WeeklyRaces,
  //   // isPrivate: true,
  //   showHeader: false,
  //   showFooter: false,
  // },
  // {
  //   path: ROUTE_PATHS.MONTHLYRACE,
  //   component: MonthlyRaces,
  //   // isPrivate: true,
  //   showHeader: false,
  //   showFooter: false,
  // },

  // {
  //   path: ROUTE_PATHS.REGISTER,
  //   component: CasinoHome,
  //   // isPrivate: true,
  //   showHeader: false,
  //   showFooter: false,
  // },
  {
    path: ROUTE_PATHS.VERIFY_EMAIL,
    component: VerifyEmail,
    // isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  // {
  //   path: ROUTE_PATHS.RACES,
  //   component: Races,
  //   // isPrivate: true,
  //   showHeader: false,
  //   showFooter: false,
  // },
  {
    path: ROUTE_PATHS.NOTIFICATIONS,
    component: Notifications,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  // {
  //   path: ROUTE_PATHS.TWITCH,
  //   component: TwitchAuth,
  //   isPrivate: false,
  //   showHeader: false,
  //   showFooter: false,
  // },
  {
    path: SPORT_ROUTES.SPORTSBOOK_HOME,
    component: SportBookHome,
    showHeader: true,
    showFooter: true,
    requiresSportsbookAccess: true,
  },
  {
    // path: SPORT_ROUTES.SPORTSBOOK_MARKETS,
    // component: SportsbookMarkets,
    path: SPORT_ROUTES.EXTRA_MARKET,
    component: SingleEvent,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
    requiresSportsbookAccess: true,
  },
  {
    // path: SPORT_ROUTES.SPORTSBOOK_MARKETS,
    // component: SportsbookMarkets,
    path: SPORT_ROUTES.SPORTSBOOK_SPORTS,
    component: SportsEvent,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
    requiresSportsbookAccess: true,
  },

  {
    // path: SPORT_ROUTES.SPORTSBOOK_MARKETS,
    // component: SportsbookMarkets,
    path: SPORT_ROUTES.SPORTSBOOK_TOURNAMENTS,
    component: SportsEvent,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
    requiresSportsbookAccess: true,
  },
  {
    path: SPORT_ROUTES.SPORTSBOOK_COUNTRY,
    component: SportsEvent,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
    requiresSportsbookAccess: true,
  },
  {
    path: SPORT_ROUTES.PREMATCH,
    component: PrematchEvent,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
    requiresSportsbookAccess: true,
  },
  {
    path: SPORT_ROUTES.MY_BETS,
    component: MyBets,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
    // requiresSportsbookAccess: true,
  },
  {
    path: SPORT_ROUTES.LIVE,
    component: LiveEvent,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
    requiresSportsbookAccess: true,
  },
  // {
  //   path: SPORT_ROUTES.LIVE,
  //   component: SportBookHome,
  //   isPrivate: false,
  //   showHeader: false,
  //   showFooter: false,
  // },
  // {
  //   path: ROUTE_PATHS.CASINO_VIEW_ALL,
  //   component: ViewAll,
  //   isPrivate: false,
  //   showHeader: true,
  //   showFooter: false,
  // },
  // {
  //   path: ROUTE_PATHS.CASINO_VIEW_ALL,
  //   component: ViewAll,
  //   isPrivate: false,
  //   showHeader: true,
  //   showFooter: false,
  // },
  // {
  //   path: ROUTE_PATHS.REFERRALS,
  //   component: Referral,
  //   isPrivate: true,
  //   showHeader: true,
  //   showFooter: true,
  // },
  // {
  //   path: ROUTE_PATHS.RESPONSIBLE_GAMBLING,
  //   component: ResponsibleGambling,
  //   isPrivate: true,
  //   showHeader: true,
  //   showFooter: true,
  // },
  {
    path: ROUTE_PATHS.LEADERBOARD,
    component: Leaderboard,
    // isPrivate: true,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.STREAMER_LEADERBOARD,
    component: StreamerLeaderboard,
    // isPrivate: true,
    showHeader: true,
    showFooter: true,
  },
];

export const accountRoutes = [
  {
    path: ROUTE_PATHS.PROFILE,
    component: Profile,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.WALLET,
    component: Wallets,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.TRANSACTIONS,
    component: Transactions,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },

  // {
  //   path: ROUTE_PATHS.SETTINGS,
  //   isPrivate: true,
  //   showHeader: false,
  //   showFooter: false,
  // },
];

export default routesList;
