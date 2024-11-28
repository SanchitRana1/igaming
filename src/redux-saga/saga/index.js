import filters from "./filters/index";
import matchesWatcher from "./matches/index";
import extraMarkets from "./extraMarkets/index";
import resultWatcher from "./results/index";
import topMatches from "./topMatches/index";
import favouriteWatcher from "./favourites/index";
import myBetsWatcher from "./mybets/index";
import betSlipWatcher from "./betSlip/index";
import betSlipSponsoredWatcher from "./betslipSponsored/index";
import topSponsoredEventWatcher from "./topSponsoredEvent/index";
import extramarketFilterWatcher from "./extramarketFilter/index";
import authenticationService from "./authentication/index";
import userInfoWatcher from "./user/index";
import userSignupWatcher from "./signup/index"
import sportsbookTransactionsWatcher from "./sportsbookTransactions/index";
import userProfileWatcher from "./userProfile/index"
import casinoProvidersWatcher from "./casino/index";
import casinoLaunchGameWatcher from "./casino/launchGame";
import depositWatcher from './deposit/index';
import withdrawWatcher from "./withdraw/index";
import bannerWatcher from "./banner/index";
import cmsDataWatcher from "./cms/index";
import BlogWatcher from "./blog/index";


const sportbookNodeWatchers = [
  filters(),
  matchesWatcher(),
  extraMarkets(),
  resultWatcher(),
  topMatches(),
  favouriteWatcher(),
  myBetsWatcher(),
  betSlipWatcher(),
  betSlipSponsoredWatcher(),
  topSponsoredEventWatcher(),
  extramarketFilterWatcher(),
  authenticationService(),
  userInfoWatcher(),
  userSignupWatcher(),
  sportsbookTransactionsWatcher(),
  userProfileWatcher(),
  casinoProvidersWatcher(),
  casinoLaunchGameWatcher(),
  depositWatcher(),
  bannerWatcher(),
  cmsDataWatcher(),
  withdrawWatcher(),
  bannerWatcher(),
  BlogWatcher()

];


export default sportbookNodeWatchers
