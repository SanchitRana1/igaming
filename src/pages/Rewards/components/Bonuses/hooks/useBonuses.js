import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getBonusesStart, claimBonusStart } from '../../../../../redux-saga/bonus/bonus.redux';

const useBonuses = () => {
  const dispatch = useDispatch();
  const [hasInitialized, setHasInitialized] = useState(false);

  const {
    loading: userBonusLoading,
    bonuses: userBonusesFromState,
    error: userBonusError,
    claimLoading,
    claimingBonus,
  } = useSelector((state) => state.bonuses);

  const { isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => {
    // Only call API once when component mounts and user is logged in
    // Don't fetch if we're currently claiming a bonus or already loading to avoid race conditions
    if (!hasInitialized && !userBonusLoading && isLoggedIn && !claimLoading) {
      dispatch(getBonusesStart());
      setHasInitialized(true);
    }
  }, [dispatch, isLoggedIn, claimLoading, hasInitialized, userBonusLoading]);

  const getIconByType = (type) => {
    switch (type?.toLowerCase()) {
      case 'instant':
        return 'instant';
      case 'daily':
        return 'daily';
      case 'weekly':
        return 'weekly';
      case 'monthly':
        return 'monthly';
      default:
        return 'daily';
    }
  };

  const getTitleByType = (type) => {
    switch (type?.toLowerCase()) {
      case 'instant':
        return 'Instant Rakeback';
      case 'daily':
        return 'Daily Bonus';
      case 'weekly':
        return 'Weekly Bonus';
      case 'monthly':
        return 'Monthly Bonus';
      default:
        return 'Daily Bonus';
    }
  };

  const getDescriptionByType = (type) => {
    switch (type?.toLowerCase()) {
      case 'instant':
        return 'Get a portion of your wagers back instantly—no waiting, no hassle!';
      case 'daily':
        return 'Earn back a share of your daily bets and boost your balance every day.';
      case 'weekly':
        return 'Enjoy consistent returns on your gameplay with weekly cashback rewards.';
      case 'monthly':
        return 'Play more, earn more—get a lump-sum cashback every month based on your activity.';
      default:
        return 'Earn back a share of your daily bets and boost your balance every day.';
    }
  };

  const formatBonusData = (bonuses) =>
    bonuses?.map((bonus) => ({
      id: bonus.id,
      titleText: getTitleByType(bonus.type),
      paraText: getDescriptionByType(bonus.type),
      iconType: getIconByType(bonus.type),
      amount: bonus.amount,
      status: bonus.status,
      type: bonus.type,
      createdAt: bonus.createdAt,
      updatedAt: bonus.updatedAt,
    })) || [];

  const handleClaimBonus = (bonusId, amount) => {
    dispatch(
      claimBonusStart({
        bonusId,
        amount,
      })
    );
  };

  return {
    userBonusLoading,
    userBonuses: formatBonusData(userBonusesFromState),
    userBonusError,
    claimLoading,
    claimingBonus,
    refetchBonuses: () => dispatch(getBonusesStart()),
    handleClaimBonus,
  };
};

export default useBonuses;
