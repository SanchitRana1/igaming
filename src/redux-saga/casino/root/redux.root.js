import { combineReducers } from '@reduxjs/toolkit';
import allGames from '../allGames/allGames.redux';
import casinoBets from '../casinoBets/casinoBets.redux';
import casinoProvider from '../casinoProvider/casinoProvider.redux';
import casinoTransaction from '../casinoTransaction/casinoTransaction.redux';
import category from '../category/category.redux';
import categoryGames from '../categoryGames/categoryGames.redux';
import favorite from '../favorite/favorite.redux';
import launchGame from '../launchGame/launchGame.redux';
import responsibleGambling from '../responsibleGambling/responsibleGambling.redux';
import recentGames from '../recentGames/recentGames.redux';

const casinoReducer = combineReducers({
  allGames,
  casinoBets,
  casinoProvider,
  casinoTransaction,
  category,
  categoryGames,
  favorite,
  launchGame,
  responsibleGambling,
  recentGames,
});

export default casinoReducer;
