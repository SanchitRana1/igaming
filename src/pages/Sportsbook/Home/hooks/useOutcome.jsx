import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { getOddName, getTypeEn, isOddActive } from '../../../../helpers/sportsBookHelper';
import { removeQuickBetLoadingState } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
// import { removeQuickBetLoadingState } from '../../../redux-saga/sportsbook/betslip/betslip.redux';

const useOutcome = (teamName, outcome, is2Column, match, isLive, providerMatchId, gridView) => {
  const [quickBetError, setQuickBetError] = useState(false);
  const { i18n } = useTranslation();
  const dispatch = useDispatch();
  const objId = `${match?.sportId}^${match?.matchId}^${outcome?.matchMarketId}^${outcome?.outcomeId}`;
  const bets = useSelector(
    (state) => state.sportsbook.betslip.bets,
    (oldValue, newValue) => isOddActive(oldValue, outcome, isLive) === isOddActive(newValue, outcome, isLive)
  );
  const quickBetLoading = useSelector(
    (state) => state.sportsbook.betslip.quickBetLoading,
    (oldValue, newValue) => `${oldValue?.[objId]?.loading}` === `${newValue?.[objId]?.loading}`
  );

  const isQuickBetLoading = !!quickBetLoading?.[objId]?.loading;
  const isQuickBetError = !!quickBetLoading?.[objId]?.error;

  const isActive = isOddActive(bets, outcome, isLive);
  const oddName = useMemo(
    () => {
      const outcomeNameEn = outcome?.marketOutcome?.outcomeName?.en || '';
      const typeName = getTypeEn(outcome?.type);
      // Prefer type names for outrights (isMatch === false); otherwise prefer outcome names.
      const isOutright = match?.isMatch === false;
      const baseName = isOutright ? typeName || outcomeNameEn : outcomeNameEn || typeName;
      return getOddName(teamName, baseName, outcome?.specialBetValue, is2Column, gridView);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      i18n.language,
      is2Column,
      outcome?.specialBetValue,
      outcome?.marketOutcome?.outcomeName?.en,
      outcome?.type,
      teamName,
      gridView,
      match?.isMatch,
    ]
  );

  useEffect(() => {
    let timer = null;
    if (isQuickBetError) {
      setQuickBetError(true);
      dispatch(removeQuickBetLoadingState({ loadingKey: objId }));
    }

    timer = setTimeout(() => {
      setQuickBetError(false);
    }, 3000);

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isQuickBetError, quickBetLoading, dispatch]);

  return { isActive, oddName, isQuickBetLoading, quickBetError };
};

export default useOutcome;
