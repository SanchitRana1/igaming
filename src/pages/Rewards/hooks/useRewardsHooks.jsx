import {
  useEffect,
  //  useMemo, useRef, useState
} from 'react';
import {
  useDispatch,
  useSelector,
  //  useSelector
} from 'react-redux';
import { fetchVipUserStart } from '../../../redux-saga/vip/vip.redux';

const useReward = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { allVipRanks, vipUser, allVipSubcategories, vipUserLoading } = useSelector((state) => state.vip);

  useEffect(() => {
    if (isLoggedIn) {
      if (!vipUser) {
        dispatch(fetchVipUserStart());
      }
    }
  }, [allVipRanks, vipUser, allVipSubcategories, isLoggedIn]);
  return {
    allVipRanks,
    vipUser,
    vipUserLoading,
  };
};

export default useReward;
