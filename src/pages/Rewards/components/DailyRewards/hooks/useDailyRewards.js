import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useMemo, useState } from 'react';
import { getBonusesStart, claimBonusStart } from '../../../../../redux-saga/bonus/bonus.redux';
import { updateProfileStart } from '../../../../../redux-saga/profile/profile.redux';

const useDailyRewards = () => {
  const dispatch = useDispatch();

  const {
    loading: userBonusLoading = false,
    bonuses: userBonusesFromState = [],
    error: userBonusError = null,
    claimLoading = false,
    claimingBonus = null,
  } = useSelector((state) => state.bonuses || {});

  const { isLoggedIn = false } = useSelector((state) => state.auth || {});
  const { userData } = useSelector((state) => state.profile || {});
  const userCurrencyCode = (userData?.currencyCode || 'USD').toUpperCase();
  const [claimModalOpen, setClaimModalOpen] = useState(false);

  // Find the daily calendar bonus from the state
  const dailyCalendarBonus = useMemo(() => {
    const bonuses = userBonusesFromState || [];
    return bonuses?.find((bonus) => bonus.type?.toLowerCase() === 'daily_calender_bonus');
  }, [userBonusesFromState]);

  const fetchBonuses = () => {
    if (isLoggedIn && !userBonusLoading && !claimLoading) {
      dispatch(getBonusesStart());
    }
  };

  // const handleOpenClaimModal = useCallback(() => {
  //   if (!dailyCalendarBonus) return;

  //   setClaimModalOpen(true);
  // }, [dailyCalendarBonus]);

  const handleCloseClaimModal = useCallback(() => {
    setClaimModalOpen(false);
  }, []);

  const handleConfirmClaim = useCallback(
    (payload) => {
      if (!dailyCalendarBonus) return;

      const bonusIds = String(dailyCalendarBonus.id)
        .split(',')
        .map((id) => Number(id.trim()))
        .filter((id) => !Number.isNaN(id));

      dispatch(
        claimBonusStart({
          bonusId: bonusIds,
          amount: payload.amount,
          bonusType: dailyCalendarBonus.type,
          currencyCode: payload.currencyCode || userCurrencyCode,
          // firstClaim: payload.firstClaim
        })
      );

      const hasClaimed = Boolean(userData.bonusClaimed);
      if (!hasClaimed) {
        dispatch(updateProfileStart({ currencyCode: payload.currencyCode || userCurrencyCode }));
      }
      handleCloseClaimModal();
    },
    [dailyCalendarBonus, dispatch, userCurrencyCode, handleCloseClaimModal, userData]
  );

  const handleClaimDailyReward = useCallback(
    (hasClaimed) => {
      if (dailyCalendarBonus && dailyCalendarBonus.amount > 0) {
        dispatch(
          claimBonusStart({
            bonusId: [dailyCalendarBonus.id],
            amount: dailyCalendarBonus.amount,
            bonusType: dailyCalendarBonus.type,
            currencyCode: userCurrencyCode,
            // firstClaim: hasClaimed
          })
        );
      }
      if (!hasClaimed) {
        dispatch(updateProfileStart({ currencyCode: userCurrencyCode }));
      }
    },
    [dailyCalendarBonus, userCurrencyCode]
  );

  const handleOpenClaimModal = useCallback(() => {
    if (!dailyCalendarBonus || !userData) return;

    const hasClaimed = Boolean(userData.bonusClaimed);

    if (hasClaimed) {
      handleClaimDailyReward(hasClaimed);
      return;
    }

    setClaimModalOpen(true);
  }, [dailyCalendarBonus, userData, handleClaimDailyReward]);

  const isDailyRewardClaimable = () =>
    dailyCalendarBonus && dailyCalendarBonus.status === 'active' && dailyCalendarBonus.amount > 0;

  const isDailyRewardClaimed = () => dailyCalendarBonus && dailyCalendarBonus.status === 'claimed';

  // const isCurrentlyClaimingDailyReward = () => {
  //     console.log({claimLoading, claimingBonus, dailyCalendarBonus})
  //   return claimLoading && claimingBonus === dailyCalendarBonus?.id;
  // }

  const isCurrentlyClaimingDailyReward = () => {
    // console.log({ claimLoading, claimingBonus, dailyCalendarBonus });
    if (!claimLoading || !Array.isArray(claimingBonus)) return false;
    const bonusIds = String(dailyCalendarBonus?.id || '')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean);
    const claimingBonusIds = claimingBonus?.map((id) => String(id).trim());

    return bonusIds?.some((id) => claimingBonusIds?.includes(id));
  };

  const getDailyRewardAmount = () => dailyCalendarBonus?.amount || 0;

  const formatAmount = (amount) => {
    if (!amount || amount === 0) return '0.00';
    return Number(amount).toFixed(2);
  };

  return {
    // Bonus state
    userBonusLoading,
    userBonusError,
    dailyCalendarBonus,

    // Actions
    fetchBonuses,
    handleClaimDailyReward,
    claimLoading,

    // Computed values
    isDailyRewardClaimable: isDailyRewardClaimable(),
    isDailyRewardClaimed: isDailyRewardClaimed(),
    isCurrentlyClaimingDailyReward: isCurrentlyClaimingDailyReward(),
    dailyRewardAmount: getDailyRewardAmount(),
    formattedDailyRewardAmount: `$${formatAmount(getDailyRewardAmount())}`,

    // modal
    claimModalOpen,
    handleOpenClaimModal,
    handleCloseClaimModal,
    handleConfirmClaim,

    userData,
  };
};

export default useDailyRewards;
