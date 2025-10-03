import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getBonusesStart, claimBonusStart } from '../../../../../redux-saga/bonus/bonus.redux';

const useBonuses = () => {
  const dispatch = useDispatch();
  const [hasInitialized, setHasInitialized] = useState(false);

  const {
    loading: userBonusLoading = false,
    bonuses: userBonusesFromState = [],
    error: userBonusError = null,
    claimLoading = false,
    claimingBonus = null,
  } = useSelector((state) => state.bonuses || {});

  const { isLoggedIn = false } = useSelector((state) => state.auth || {});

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
      case 'daily_calender_bonus':
        return 'daily';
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
      case 'daily_calender_bonus':
        return 'Daily Calender Bonus';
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
      case 'daily_calender_bonus':
        return 'Complete daily tasks and collect your calendar rewards every day.';
      default:
        return 'Earn back a share of your daily bets and boost your balance every day.';
    }
  };

  const allBonusTypes = ['instant', 'daily', 'weekly', 'monthly', 'daily_calender_bonus'];

  const formatBonusData = (bonuses) => {
    const apiBonusMap = {};
    bonuses?.forEach((bonus) => {
      apiBonusMap[bonus.type?.toLowerCase()] = bonus;
    });

    return allBonusTypes.map((type) => {
      const apiBonus = apiBonusMap[type];

      if (apiBonus) {
        return {
          id: apiBonus.id,
          titleText: getTitleByType(apiBonus.type),
          paraText: getDescriptionByType(apiBonus.type),
          iconType: getIconByType(apiBonus.type),
          amount: apiBonus.amount,
          status: apiBonus.status,
          type: apiBonus.type,
          createdAt: apiBonus.createdAt,
          updatedAt: apiBonus.updatedAt,
          isFromAPI: true,
        };
      }
      return {
        id: `disabled-${type}`,
        titleText: getTitleByType(type),
        paraText: getDescriptionByType(type),
        iconType: getIconByType(type),
        amount: 0,
        status: 'disabled',
        type,
        createdAt: null,
        updatedAt: null,
        isFromAPI: false,
      };
    });
  };

  const handleClaimBonus = (bonus) => {
    if (!bonus) return;
    dispatch(
      claimBonusStart({
        bonusId: bonus.id,
        amount: bonus.amount,
        bonusType: bonus.type,
      })
    );
  };

  const refetchBonuses = () => dispatch(getBonusesStart());

  return {
    userBonusLoading,
    userBonuses: formatBonusData(userBonusesFromState),
    userBonusError,
    claimLoading,
    claimingBonus,
    refetchBonuses,
    handleClaimBonus,
  };
};

export default useBonuses;
