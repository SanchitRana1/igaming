import { combineReducers } from "@reduxjs/toolkit";
// import SBreducer from "SportsBook/BetBalancer/Store/slice/index";

import sportReducerNode from "../../redux-saga/redux/index";
import user from "./slices/user.slice";
import depositAmount from "./slices/depositAmount.slice";
import withdrawAmount from "./slices/withdrawAmount.slice";
import gameSetting from "./slices/gameSetting.slice";
import auth from "./slices/auth.slice";
import games from "./slices/games.slice";
import settings from "./slices/settings.slice";
import wallet from "./slices/wallet.slice";
import lobby from "./slices/lobby.slice";
import bonus from "./slices/bonus.slice";
import transactions from "./slices/usersTransaction.slice";
import loader from "./slices/loader.slice";
import casino from "./slices/casino.slice";
import searchPopup from "./slices/searchPopup.slice";
import language from "./slices/language.slice";
import general from "./slices/general.slice";
import limits from "./slices/limits.slice";
import payment from "./slices/payment.slice";
import metamask from "./slices/metamask.slice";
import tournament from "./slices/tournament.slice";
import paymentProvider from "./slices/paymentProvider.slice";
import notification from "./slices/notification.slice";
import disputeResolution from "./slices/disputeResolution.slice";

const rootReducer = combineReducers({
  user,
  settings,
  gameSetting,
  auth,
  games,
  wallet,
  lobby,
  bonus,
  transactions,
  loader,
  casino,
  searchPopup,
  language,
  general,
  limits,
  payment,
  depositAmount,
  withdrawAmount,
  metamask,
  tournament,
  paymentProvider,
  notification,
  disputeResolution,
  sportbook: sportReducerNode
  // sport book slices
  // ...SBreducer,
});

export default rootReducer;
