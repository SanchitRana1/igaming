import { lazy } from 'react';
import { ROUTE_PATHS } from 'constants/index';
// import AboutUs from 'pages/AboutUs/index';
import Blog from '../pages/Blog/index';
import BlogContent from "../pages/Blog/blogContent"
import CmsPage from '../pages/CmsPage/index';
import ProviderPage from '../pages/Casino/components/provider/index';
// import Blog from 'pages/Blog/index';
// import BlogContent from 'pages/Blog/blogContent';

const Profile = lazy(() => import('pages/Profile'));
const ForgetPassword = lazy(() => import('pages/ForgetPassword'));
const VerifyEmail = lazy(() => import('pages/VerifyEmail'));
const Signin = lazy(()=> import('pages/Signin'));
const Signup = lazy(()=> import('pages/UserSignup'))
const Home = lazy(() => import('pages/Home'));
const Notification = lazy(() => import('pages/Notifications'));
const Casino = lazy(() => import('pages/Casino'));
const Promotions = lazy(() => import('pages/Promotions/index'));
// const Tournament = lazy(() => import('pages/Tournament/index'));
// const Cms = lazy(() => import('pages/Cms/index'));
const GameContainer = lazy(() => import('pages/GameContainer/index'));
const LoyaltyBonus = lazy(() => import('pages/Loyalty/index'));
const PromotionsPage = lazy(
  () => import('pages/Promotions/components/PromotionsPage')
);
const ViewAllPage = lazy(() => import('pages/Casino/ViewAllPage/index'));
// const TournamentsPage = lazy(
//   () => import('pages/Tournament/Components/TournamentsPage')
// );
const ComingSoonPage = lazy(() => import('components/layout/ComingSoon'));
const SportBookIframe = lazy(() => import('pages/SportBookIframe'));
const CreateDispute = lazy(
  () => import('pages/Profile/DisputeResolution/Components/CreateDispute')
);
const DisputeResolutionDetail = lazy(
  () => import('pages/Profile/DisputeResolution/Components/index')
);
const routesList = [
  {
    path: ROUTE_PATHS.HOME,
    component: Home,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.CMS,
    component: CmsPage,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.NOTIFICATION,
    component: Notification,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.SIGNIN,
    component: Signin,
    showHeader: false,
    showFooter: true,
    // component: Home,
  },
  {
    path: ROUTE_PATHS.METAMASKSIGNUP,
    showHeader: true,
    showFooter: true,
    component: Home,
  },
  {
    path: ROUTE_PATHS.USERSIGNUP,
    component: Signup,
    showHeader: true,
    showFooter: true,
    // component: Home,
  },
  {
    path: ROUTE_PATHS.LOYALTY_BONUS_PAGE,
    component: LoyaltyBonus,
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
  {
    path: ROUTE_PATHS.TOURNAMENT_PLAYGAME,
    component: GameContainer,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.SEND_RESET_LINK,
    component: ForgetPassword,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.RESET_PASSWORD,
    component: ForgetPassword,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.VERIFY_EMAIL,
    component: VerifyEmail,
    isPrivate: false,
    showHeader: false,
    showFooter: false,
  },

  {
    path: [ROUTE_PATHS.CASINO, ROUTE_PATHS.GAME_CATAGORY],
    component: Casino,
    module: 'casino',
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
    path: ROUTE_PATHS.PROMOTIONS_PAGE_ID,
    component: PromotionsPage,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.VIEW_ALL_PAGE,
    component: ViewAllPage,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  // {
  // 	path: ROUTE_PATHS.TOURNAMENT,
  // 	component: Tournament,
  // 	isPrivate: false,
  // 	showHeader: true,
  // 	showFooter: true,
  // },

  // {
  // 	path: ROUTE_PATHS.TOURNAMENTS_PAGE_ID,
  // 	component: TournamentsPage,
  // 	isPrivate: false,
  // 	showHeader: true,
  // 	showFooter: true,
  // },
  {
    path: [
      ROUTE_PATHS.PROFILE,
      ROUTE_PATHS.BALANCE,
      ROUTE_PATHS.DEPOSIT,
      ROUTE_PATHS.DEPOSITAMOUNT,
      ROUTE_PATHS.WITHDRAWAMOUNT,
      ROUTE_PATHS.CREATE_DISPUTE,
      ROUTE_PATHS.DETAILS_DISPUTE,
      ROUTE_PATHS.DISPUTE_RESOLUTION,
      ROUTE_PATHS.WITHDRAWALS,
      ROUTE_PATHS.CASINO_BET,
      ROUTE_PATHS.SPORTS_BET,
      ROUTE_PATHS.LOYALTY,
      ROUTE_PATHS.REFERRALS,
      ROUTE_PATHS.SETTINGS,
      ROUTE_PATHS.TRANSACTIONS,
      ROUTE_PATHS.VERIFICATION,
      ROUTE_PATHS.LIMITS,
      ROUTE_PATHS.MY_BONUSES,
      ROUTE_PATHS.CASINO_LIMITS,
      ROUTE_PATHS.SPORTS_LIMITS
    ],
    component: Profile,
    isPrivate: true,
    showHeader: true,
    showFooter: true,
  },
  // {
  //   path: ROUTE_PATHS.CMS,
  //   component: Cms,
  //   isPrivate: false,
  //   showHeader: true,
  //   showFooter: true,
  // },
  {
    path: ROUTE_PATHS.COMINGSOON,
    component: ComingSoonPage,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.SPORTBOOK,
    component: SportBookIframe,
    module: 'sportsbook',
    isPrivate: false,
    showHeader: true,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.CREATE_DISPUTE,
    component: CreateDispute,
    module: 'casino',
    isPrivate: false,
    showHeader: true,
    showFooter: false,
  },
  {
    path: ROUTE_PATHS.DETAILS_DISPUTE,
    component: DisputeResolutionDetail,
    isPrivate: false,
    showHeader: true,
    showFooter: false,
  },
  {
    path: [ROUTE_PATHS.BLOG, ROUTE_PATHS.CASINO_BLOG, ROUTE_PATHS.SPORTS_BLOG],
    component: Blog,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: [ROUTE_PATHS.BLOGCONTENT, ROUTE_PATHS.CASINO_BLOGCONTENT, ROUTE_PATHS.SPORTS_BLOGCONTENT],
    component: BlogContent,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
  {
    path: ROUTE_PATHS.PROVIDER,
    component: ProviderPage,
    isPrivate: false,
    showHeader: true,
    showFooter: true,
  },
];

export default routesList;
