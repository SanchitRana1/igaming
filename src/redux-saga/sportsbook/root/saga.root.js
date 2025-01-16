import tournament from '../tournament/tournament.saga';
import sport from '../sport/sport.saga';
import matches from '../matches/matches.saga';
import betslip from '../betslip/betslip.saga';
import singleEvent from '../singleEvent/singleEvent.saga';
import favorite from '../favorite/favorite.saga';
import myBets from '../myBets/myBets.saga';
import setting from '../setting/setting.saga';
// import singleEventSocket from '../singleEvent/singleEventSocket.saga';
// import matchesSocket from '../matches/matchesSocket.saga';
import betslipSocketWatcher from '../betslip/betslipSocket.saga';
import mtsWatcher from '../mts/mtsSocket.saga';

const sportsbookWatchers = [
  sport(),
  tournament(),
  matches(),
  betslip(),
  singleEvent(),
  favorite(),
  // singleEventSocket(),
  setting(),
  myBets(),
  // matchesSocket(),
  betslipSocketWatcher(),
  mtsWatcher(),
];

export default sportsbookWatchers;
