import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { getBonusesStart, claimBonusStart } from '../../../../../redux-saga/bonus/bonus.redux';

const useRewardDropdown = () => {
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

  const fetchBonuses = useCallback(() => {
    if (isLoggedIn && !userBonusLoading && !claimLoading) {
      dispatch(getBonusesStart());
    }
  }, [isLoggedIn, userBonusLoading, claimLoading, dispatch]);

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
        return 'instantRakeback';
      case 'daily':
        return 'dailyBonus';
      case 'weekly':
        return 'weeklyBonus';
      case 'monthly':
        return 'monthlyBonus';
      case 'daily_calender_bonus':
        return 'dailyCalendarBonus';
      default:
        return 'dailyBonus';
    }
  };

  const allBonusTypes = ['instant', 'daily', 'weekly', 'monthly', 'daily_calender_bonus'];

  const formatBonusData = (bonuses) => {
    const normalizeType = (type) => type?.toLowerCase();

    const mergeRules = {
      monthly: ['monthly', 'monthly_loss'],
      weekly: ['weekly', 'weekly_loss'],
    };

    const combinedMap =
      bonuses?.reduce((acc, bonus) => {
        const type = normalizeType(bonus.type);
        const targetType = Object.keys(mergeRules).find((key) => mergeRules[key].includes(type)) || type;

        if (!acc[targetType]) {
          acc[targetType] = { ...bonus, type: targetType };
        } else {
          acc[targetType].amount += bonus.amount;
          // Merge IDs (comma-separated)
          acc[targetType].id = `${acc[targetType].id},${bonus.id}`;
          if (new Date(bonus.updatedAt) > new Date(acc[targetType].updatedAt)) {
            acc[targetType].updatedAt = bonus.updatedAt;
          }
        }

        return acc;
      }, {}) || {};

    return allBonusTypes.map((type) => {
      const apiBonus = combinedMap[type];

      if (apiBonus) {
        return {
          id: apiBonus.id,
          titleText: getTitleByType(apiBonus.type),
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

  // const formatBonusData = (bonuses) => {
  //   const apiBonusMap = {};
  //   bonuses?.forEach((bonus) => {
  //     apiBonusMap[bonus.type?.toLowerCase()] = bonus;
  //   });
  //   return allBonusTypes.map((type) => {
  //     const apiBonus = apiBonusMap[type];

  //     if (apiBonus) {
  //       return {
  //         id: apiBonus.id,
  //         titleText: getTitleByType(apiBonus.type),
  //         iconType: getIconByType(apiBonus.type),
  //         amount: apiBonus.amount,
  //         status: apiBonus.status,
  //         type: apiBonus.type,
  //         createdAt: apiBonus.createdAt,
  //         updatedAt: apiBonus.updatedAt,
  //         isFromAPI: true,
  //       };
  //     }
  //     return {
  //       id: `disabled-${type}`,
  //       titleText: getTitleByType(type),
  //       iconType: getIconByType(type),
  //       amount: 0,
  //       status: 'disabled',
  //       type,
  //       createdAt: null,
  //       updatedAt: null,
  //       isFromAPI: false,
  //     };
  //   });
  // };

  // const handleClaimBonus = (bonus) => {
  //   if (!bonus) return;
  //   console.log('Bonus', bonus)
  //   dispatch(
  //     claimBonusStart({
  //       bonusId: bonus.id,
  //       amount: bonus.amount,
  //       bonusType: bonus.type,
  //     })
  //   );
  // };

  const handleClaimBonus = (bonus) => {
    if (!bonus) return;
    const bonusIds = bonus.id
      ?.toString()
      ?.split(',')
      ?.map((id) => Number(id.trim()))
      ?.filter((id) => !Number.isNaN(id)); // ensure valid numbers only
    dispatch(
      claimBonusStart({
        bonusId: bonusIds,
        amount: bonus.amount,
        bonusType: bonus.type,
        currencyCode: userCurrencyCode,
      })
    );
  };

  return {
    userBonusLoading,
    userBonuses: formatBonusData(userBonusesFromState || []),
    userBonusError,
    claimLoading,
    claimingBonus,
    fetchBonuses,
    handleClaimBonus,
  };
};

export default useRewardDropdown;
