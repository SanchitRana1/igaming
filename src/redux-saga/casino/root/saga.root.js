import allGames from '../allGames/allGames.saga';
import casinoBets from '../casinoBets/casinoBets.saga';
import casinoProvider from '../casinoProvider/casinoProvider.saga';
import casinoTransaction from '../casinoTransaction/casinoTransaction.saga';
import category from '../category/category.saga';
import categoryGames from '../categoryGames/categoryGames.saga';
import favorite from '../favorite/favorite.saga';
import launchGame from '../launchGame/launchGame.saga';
import recentGames from '../recentGames/recentGames.saga';
import responsibleGambling from '../responsibleGambling/responsibleGambling.saga';

const casinoWatchers = [
  allGames(),
  casinoBets(),
  casinoProvider(),
  casinoTransaction(),
  category(),
  categoryGames(),
  favorite(),
  launchGame(),
  recentGames(),
  responsibleGambling(),
];

export default casinoWatchers;
