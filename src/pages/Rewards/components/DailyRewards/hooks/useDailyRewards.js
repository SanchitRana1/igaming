import { useDispatch, useSelector } from 'react-redux';
import { useMemo } from 'react';
import { getBonusesStart, claimBonusStart } from '../../../../../redux-saga/bonus/bonus.redux';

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

  // Find the daily calendar bonus from the state
  const dailyCalendarBonus = useMemo(() => {
    const bonuses = userBonusesFromState || [];
    return bonuses.find((bonus) => bonus.type?.toLowerCase() === 'daily_calender_bonus');
  }, [userBonusesFromState]);

  const fetchBonuses = () => {
    if (isLoggedIn && !userBonusLoading && !claimLoading) {
      dispatch(getBonusesStart());
    }
  };

  const handleClaimDailyReward = () => {
    if (dailyCalendarBonus && dailyCalendarBonus.amount > 0) {
      dispatch(
        claimBonusStart({
          bonusId: [dailyCalendarBonus.id],
          amount: dailyCalendarBonus.amount,
          bonusType: dailyCalendarBonus.type,
        })
      );
    }
  };

  const isDailyRewardClaimable = () =>
    dailyCalendarBonus && dailyCalendarBonus.status === 'active' && dailyCalendarBonus.amount > 0;

  const isDailyRewardClaimed = () => dailyCalendarBonus && dailyCalendarBonus.status === 'claimed';

  // const isCurrentlyClaimingDailyReward = () => {
  //     console.log({claimLoading, claimingBonus, dailyCalendarBonus})
  //   return claimLoading && claimingBonus === dailyCalendarBonus?.id;
  // }

  const isCurrentlyClaimingDailyReward = () => {
    if (!claimLoading || !Array.isArray(claimingBonus)) return false;
    const bonusIds = String(dailyCalendarBonus?.id)
      .split(',')
      .map((id) => Number(id.trim()))
      .filter((id) => !Number.isNaN(id));
    return bonusIds.some((id) => claimingBonus.includes(id));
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

    // Computed values
    isDailyRewardClaimable: isDailyRewardClaimable(),
    isDailyRewardClaimed: isDailyRewardClaimed(),
    isCurrentlyClaimingDailyReward: isCurrentlyClaimingDailyReward(),
    dailyRewardAmount: getDailyRewardAmount(),
    formattedDailyRewardAmount: `$${formatAmount(getDailyRewardAmount())}`,
  };
};

export default useDailyRewards;
