import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLeaderboardDataStart } from '../../../redux-saga/leaderboard/leaderboard.redux';

const DEFAULT_LIMIT = 10;

const useLeaderboardService = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const fetchLeaderboard = useCallback(
    ({ limit = DEFAULT_LIMIT, userId = userData?.id, filterValue } = {}) => {
      const payload = { limit };

      if (userId !== undefined && userId !== null) {
        payload.userId = userId;
      }

      if (filterValue !== undefined) {
        payload.filterValue = filterValue;
      }

      dispatch(fetchLeaderboardDataStart(payload));
    },
    [dispatch, userData?.id]
  );

  return { fetchLeaderboard };
};

export default useLeaderboardService;
