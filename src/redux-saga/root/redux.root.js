import { combineReducers } from '@reduxjs/toolkit';
import UI from '../UI/UI.redux';
import auth from '../auth/auth.redux';
import profile from '../profile/profile.redux';
import cms from '../cms/cms.redux';
import promotions from '../promotions/promotions.redux';
import kyc from '../kyc/kyc.redux';
import user from '../user/user.redux';
import resetPassword from '../resetPassword/resetPassword.redux';
import countries from '../countries/countries.redux';
import chatbox from '../chatbox/chatbox.redux';
import sportsbookReducer from '../sportsbook/root/redux.root';
import casinoReducer from '../casino/root/redux.root';
import affiliate from '../affiliate/affiliate.redux';
import banner from '../banner/banner.redux';
import advertisements from '../advertisements/advertisements.redux';
import airDrop from '../airDrop/airdrop.redux';
import rewards from '../rewards/rewards.redux';
import globalSearch from '../globalSearch/globalSearch.redux';
import coinsPaid from '../coinspaidPayments/coinspaid.redux';
import bonuses from '../bonus/bonus.redux';
import transactionReport from '../transactionReport/transactionReport.redux';
import depositBonus from '../depositBonus/depositBonus.redux';
import twoFactorAuthSetting from '../twoFactorSetting/setting.redux';
import privateProfileSetting from '../privateProfile/private.redux';
import notifications from '../notifications/notifications.redux';
import transaction from '../transactions/transactions.redux';
import vip from '../vip/vip.redux';
import leaderboard from '../leaderboard/leaderboard.redux';
import races from '../races/races.redux';

const rootReducer = combineReducers({
  casino: casinoReducer,
  sportsbook: sportsbookReducer,
  UI,
  auth,
  profile,
  cms,
  kyc,
  user,
  resetPassword,
  countries,
  promotions,
  chatbox,
  affiliate,
  banner,
  advertisements,
  airDrop,
  rewards,
  globalSearch,
  coinsPaid,
  bonuses,
  transactionReport,
  depositBonus,
  twoFactorAuthSetting,
  privateProfileSetting,
  notifications,
  transaction,
  vip,
  leaderboard,
  races,
});

export default rootReducer;
