import { compareInString } from './helper';

const isBetEqual = (bet1, bet2) =>
  compareInString(bet1?.providerOutcomeId, bet2?.providerOutcomeId) &&
  compareInString(bet1?.specialBetValue, bet2?.specialBetValue) &&
  compareInString(bet1?.feedProvider, bet2?.feedProvider) &&
  compareInString(bet1?.outcomeId, bet2?.outcomeId) &&
  compareInString(bet1?.matchMarketId, bet2?.matchMarketId) &&
  compareInString(bet1?.isLive, bet2?.isLive) &&
  compareInString(bet1?.marketId, bet2?.marketId) &&
  compareInString(bet1?.matchId, bet2?.matchId);

export default isBetEqual;
