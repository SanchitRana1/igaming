import { combineReducers } from "@reduxjs/toolkit";
import filters from "./filters/index";
import matches from "./matches/index";
import betslip from "./betslip/index";
import languages from "./languages/index";
import results from "./results/index";
import extraMarkets from "./extraMarkets/index";
import topMatches from "./topMatches/index";
import favourites from "./favourites/index";
import mybets from "./mybets/index";
import stream from "./stream/index";
import topSponsoredEvent from "./topSponsoredEvent/index";
import betslipSponsored from "./betslipSponsord/index";
import { closeChannels } from "./common/index";
import extramarketFilter from "./extramarketFilter/index";
import toast from "./toast/index";
import authentication from "./authentication/index";
import userInfo from './user/index'
import signup from "./signup/index"
import sportsbookTransactions from "./sportsbookTransactions/index";
import userProfile from "./userProfile/index";
import casino from "./casino/index";
import casinoLaunchGame from './casino/launchGame';
import deposit from './deposit/index';
import withdraw from "./withdraw/index";
import banner from './banners/index'
import betDisplayType from "./betDisplayType/index";
import cms from "./cms/index";
import blog from "./blog/index";


const sportReducerNode = combineReducers({
  closeChannels,
  filters,
  matches,
  betslip,
  languages,
  results,
  mybets,
  extraMarkets,
  topMatches,
  favourites,
  stream,
  topSponsoredEvent,
  betslipSponsored,
  extramarketFilter,
  toast,
  authentication,
  userInfo,
  signup,
  sportsbookTransactions,
  userProfile,
  casino,
  casinoLaunchGame,
  deposit,
  withdraw,
  banner,
  betDisplayType,
  cms,
  blog
});

export default sportReducerNode;
