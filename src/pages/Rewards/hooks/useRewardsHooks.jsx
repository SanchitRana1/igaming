import {
  useCallback,
  useEffect,
  useRef,
  useState,
  //  useMemo, useState
} from 'react';
import {
  useDispatch,
  useSelector,
  //  useSelector
} from 'react-redux';
import { getClaimedRewardsStart } from '../../../redux-saga/rewards/rewards.redux';
import useBonuses from '../components/Bonuses/hooks/useBonuses';
import { updateProfileStart } from '../../../redux-saga/profile/profile.redux';

const useReward = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { allVipRanks, vipUser, allVipSubcategories, vipUserLoading } = useSelector((state) => state.vip);
  const { claimedRewards, isClaimRewardsLoading } = useSelector((state) => state?.rewards);
  const claimedRewardsRef = useRef(false);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [selectedBonus, setSelectedBonus] = useState(null);
  const { userData } = useSelector((state) => state?.profile);
  // reuse bonuses hook
  const { handleClaimBonus, claimLoading } = useBonuses();

  // close modal
  const handleCloseClaimModal = useCallback(() => {
    setClaimModalOpen(false);
    setSelectedBonus(null);
  }, []);

  // confirm claim (API call bridge)
  const handleConfirmClaim = useCallback(
    (payload) => {
      if (!selectedBonus) return;

      handleClaimBonus({
        bonus: selectedBonus,
        amountOverride: payload.amount,
        currencyCode: payload.currencyCode,
        firstClaim: payload?.firstClaim,
      });

      const hasClaimed = Boolean(userData.bonusClaimed);
      if (!hasClaimed) {
        dispatch(updateProfileStart({ currencyCode: payload.currencyCode }));
      }
      handleCloseClaimModal();
    },
    [selectedBonus, userData, handleClaimBonus, handleCloseClaimModal]
  );

  // open modal
  const handleOpenClaimModal = useCallback(
    (bonus) => {
      if (!bonus || !userData) return;
      const hasClaimed = userData?.bonusClaimed;
      if (hasClaimed) {
        handleClaimBonus({ bonus });
      } else {
        setSelectedBonus(bonus);
        setClaimModalOpen(true);
      }
    },
    [userData, handleClaimBonus]
  );
  // const handleOpenClaimModal = useCallback((bonus) => {
  //   setSelectedBonus(bonus);
  //   // console.log({bonus, bonusClaimed:})
  //   // if(userData?.bonusClaimed){
  //   //   handleConfirmClaim(bonus)
  //   // }else{
  //   setClaimModalOpen(true);
  //   // }
  // }, []);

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

    claimModalOpen,
    selectedBonus,
    claimLoading,

    handleOpenClaimModal,
    handleCloseClaimModal,
    handleConfirmClaim,
    userData,
  };
};

export default useReward;
