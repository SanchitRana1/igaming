import {
  useEffect,
  useRef,
  //  useMemo, useState
} from 'react';
import {
  useDispatch,
  useSelector,
  //  useSelector
} from 'react-redux';
import { getClaimedRewardsStart } from '../../../redux-saga/rewards/rewards.redux';

const useReward = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { allVipRanks, vipUser, allVipSubcategories, vipUserLoading } = useSelector((state) => state.vip);
  const { claimedRewards, isClaimRewardsLoading } = useSelector((state) => state?.rewards);
  const claimedRewardsRef = useRef(false);

  useEffect(() => {
    if (!isLoggedIn || claimedRewardsRef.current) return;

    dispatch(getClaimedRewardsStart());
    claimedRewardsRef.current = true;
  }, [isLoggedIn, claimedRewards]);

  return {
    allVipRanks,
    vipUser,
    vipUserLoading,
    allVipSubcategories,
    claimedRewards,
    isClaimRewardsLoading,
  };
};

export default useReward;
