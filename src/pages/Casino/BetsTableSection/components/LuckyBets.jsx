import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useLeaderboard from '../../../Leaderboard/hooks/useLeaderboard';
import { fetchLeaderboardDataStart } from '../../../../redux-saga/leaderboard/leaderboard.redux';

const LuckyBets = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const { leaderboardDataLoading, leaderboardData } = useSelector((state) => state.leaderboard);
  const { columns, data } = useLeaderboard({ leaderboardData: leaderboardData?.leaderBoard });

  useEffect(() => {
    dispatch(fetchLeaderboardDataStart({ userId: userData?.id, limit: 10 }));
  }, [dispatch, userData?.id]);

  return <CustomTable stickyHeader columns={columns} data={data} loading={leaderboardDataLoading} />;
};

export default LuckyBets;
