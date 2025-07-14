import { combineReducers } from '@reduxjs/toolkit';
import sport from '../sport/sport.redux';
import tournament from '../tournament/tournament.redux';
import matches from '../matches/matches.redux';
import betslip from '../betslip/betslip.redux';
import singleEvent from '../singleEvent/singleEvent.redux';
import favorite from '../favorite/favorite.redux';
import setting from '../setting/setting.redux';
import myBets from '../myBets/myBets.redux';
import mts from '../mts/mts.redux';
import sportsBets from '../sportsBets/sportsBets.redux';

const sportsbookReducer = combineReducers({
  sport,
  tournament,
  matches,
  betslip,
  singleEvent,
  favorite,
  setting,
  myBets,
  mts,
  sportsBets,
});

export default sportsbookReducer;
