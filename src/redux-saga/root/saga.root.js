import { all } from 'redux-saga/effects';
import auth from '../auth/auth.saga';
import profile from '../profile/profile.saga';
import socketWatcher from '../user/wallet.saga';
import cmsWatcher from '../cms/cms.saga';
import kycWatcher from '../kyc/kyc.saga';
import userWatcher from '../user/user.saga';
import resetPasswordWatcher from '../resetPassword/resetPassword.saga';
import countriesWatcher from '../countries/countries.saga';
import chatboxWatcher from '../chatbox/chatbox.saga';
import chatSocketWatcher from '../chatbox/ws';
import liveBetsSocketWatcher from '../casino/casinoBets/ws';
import sportsbookWatchers from '../sportsbook/root/saga.root';
import casinoWatchers from '../casino/root/saga.root';
import affiliateWatcher from '../affiliate/affiliate.saga';
import bannerWatcher from '../banner/banner.saga';
import advertisementWatcher from '../advertisements/advertisements.saga';
import airDropWatcher from '../airDrop/airdrop.saga';
import rewardsWatcher from '../rewards/rewards.saga';
import globalSearchWatcher from '../globalSearch/globalSearch.saga';
import coinsPaidWatcher from '../coinspaidPayments/coinspaid.saga';
import bonusWatcher from '../bonus/bonus.saga';
import transactionReportWatcher from '../transactionReport/transactionReport.saga';
import depositBonusWatcher from '../depositBonus/depositBonus.saga';
import twoFactorAuthWatcher from '../twoFactorSetting/setting.saga';
import privateProfileWatcher from '../privateProfile/private.saga';
import notificationWatcher from '../notifications/notifications.saga';
import transactionwatcher from '../transactions/transactions.saga';
import promotionsWatcher from '../promotions/promotions.saga';
import liveSportsBetsSocketWatcher from '../sportsbook/sportsBets/ws';
import openBetsSocketWatcher from '../sportsbook/myBets/myBetsSocket.saga';
import vipWatcher from '../vip/vip.saga';
import racesWatcher from '../races/races.saga';

import leaderboardWatcher from '../leaderboard/leaderboard.saga';

export default function* rootSaga() {
  yield all([
    ...casinoWatchers.map((watcherFunc) => watcherFunc),
    ...sportsbookWatchers.map((watcherFunc) => watcherFunc),
    auth(),
    profile(),
    socketWatcher(),
    cmsWatcher(),
    kycWatcher(),
    userWatcher(),
    resetPasswordWatcher(),
    countriesWatcher(),
    chatboxWatcher(),
    chatSocketWatcher(),
    liveBetsSocketWatcher(),
    affiliateWatcher(),
    bannerWatcher(),
    advertisementWatcher(),
    airDropWatcher(),
    rewardsWatcher(),
    globalSearchWatcher(),
    coinsPaidWatcher(),
    bonusWatcher(),
    transactionReportWatcher(),
    depositBonusWatcher(),
    twoFactorAuthWatcher(),
    privateProfileWatcher(),
    notificationWatcher(),
    transactionwatcher(),
    promotionsWatcher(),
    liveSportsBetsSocketWatcher(),
    openBetsSocketWatcher(),
    vipWatcher(),
    leaderboardWatcher(),
    racesWatcher(),
  ]);
}
