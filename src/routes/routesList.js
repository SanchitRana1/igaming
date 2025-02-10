import { lazy } from 'react';
import { ROUTE_PATHS, SPORT_ROUTES } from './routesPath';

// const Profile = lazy(() => import('../pages/Account/Profile'));
// const Rewards = lazy(() => import('../pages/Rewards'));
// const Settings = lazy(() => import('../pages/Account/Settings'));
// const Transactions = lazy(() => import('../pages/Account/Transactions'));
const Affiliate = lazy(() => import('../pages/Affiliate'));
const Profile = lazy(() => import('../pages/profile/index'));

const LaunchGame = lazy(() => import('../pages/Casino/OldCode/LaunchGame'));
const Favorites = lazy(() => import('../pages/Casino/OldCode/Favorites'));
const Recents = lazy(() => import('../pages/Casino/OldCode/Recents'));
const About = lazy(() => import('../pages/About'));
const CasinoHome = lazy(() => import('../pages/Casino/Home'));
const Home = lazy(() => import('../pages/Home'));
const ViewAllGames = lazy(() => import('../pages/Casino/OldCode/ViewAll'));
const Promotions = lazy(() => import('../pages/Promotions'));
const GameContainer = lazy(() => import('../pages/Casino/OldCode/GameContainer'));
const Races = lazy(() => import('../pages/Races'));
const Challenges = lazy(() => import('../pages/Challenges'));
const Airdrop = lazy(() => import('../pages/Airdrop'));
const GlobalSearchResult = lazy(() => import('../pages/GlobalSearchResult'));
const Notifications = lazy(() => import('../pages/Notifications'));
const TwitchAuth = lazy(() => import('../pages/TwitchAuth'));
const Cms = lazy(() => import('../pages/Cms'));
const SportBookHome = lazy(() => import('../pages/Sportsbook/Home'));
// const LoyaltyBonus = lazy(() => import('pages/Loyalty/index'));
// const PromotionsPage = lazy(
// 	() => import('pages/Promotions/components/PromotionsPage')
// );
const ComingSoonPage = lazy(() => import('../pages/ComingSoon'));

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
    path: ROUTE_PATHS.ABOUT,
    component: About,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.GAME_CATAGORY,
    component: ViewAllGames,
    isPrivate: false,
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
    path: ROUTE_PATHS.CMS,
    component: Cms,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.COMINGSOON,
    component: ComingSoonPage,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.GAME,
    component: LaunchGame,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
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
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.REWARDS,
    // component: Rewards,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.AFFILIATE,
    component: Affiliate,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.REGISTER,
    component: CasinoHome,
    // isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.RACES,
    component: Races,
    // isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.CHALLENGES,
    component: Challenges,
    // isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.AIRDROP,
    component: Airdrop,
    // isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.GLOBAL_SEARCH,
    component: GlobalSearchResult,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.NOTIFICATIONS,
    component: Notifications,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.TWITCH,
    component: TwitchAuth,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
  },
  {
    path: SPORT_ROUTES.SPORTSBOOK_HOME,
    component: SportBookHome,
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
    path: ROUTE_PATHS.TRANSACTIONS,
    // component: Transactions,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },

  {
    path: ROUTE_PATHS.SETTINGS,
    // component: Settings,
    isPrivate: true,
    showHeader: false,
    showFooter: false,
  },
];

export default routesList;
