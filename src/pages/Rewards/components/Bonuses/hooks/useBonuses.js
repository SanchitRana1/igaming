import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getBonusesStart, claimBonusStart } from '../../../../../redux-saga/bonus/bonus.redux';
import { updateProfileStart } from '../../../../../redux-saga/profile/profile.redux';

const useBonuses = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [hasInitialized, setHasInitialized] = useState(false);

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
        return t('instantRakeback');
      case 'daily':
        return t('dailyBonus');
      case 'weekly':
        return t('weeklyBonus');
      case 'monthly':
        return t('monthlyBonus');
      case 'daily_calender_bonus':
        return t('dailyCalendarBonus');
      default:
        return t('dailyBonus');
    }
  };

  const getDescriptionByType = (type) => {
    switch (type?.toLowerCase()) {
      case 'instant':
        return t('bonusHookInstantRakebackDescription');
      case 'daily':
        return t('bonusHookDailyBonusDescription');
      case 'weekly':
        return t('bonusHookWeeklyBonusDescription');
      case 'monthly':
        return t('bonusHookMonthlyBonusDescription');
      case 'daily_calender_bonus':
        return t('dailyCalendarBonusDescription');
      default:
        return t('bonusHookDailyBonusDescription');
    }
  };

  const allBonusTypes = ['instant', 'daily', 'weekly', 'monthly', 'daily_calender_bonus'];

  // const formatBonusData = (bonuses) => {
  //   const apiBonusMap = {};
  //   bonuses?.forEach((bonus) => {
  //     apiBonusMap[bonus.type?.toLowerCase()] = bonus;
  //   });
  //   console.log("Bonuses", bonuses)

  //   return allBonusTypes.map((type) => {
  //     const apiBonus = apiBonusMap[type];

  //     if (apiBonus) {
  //       return {
  //         id: apiBonus.id,
  //         titleText: getTitleByType(apiBonus.type),
  //         paraText: getDescriptionByType(apiBonus.type),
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
  //       paraText: getDescriptionByType(type),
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

  const handleClaimBonus = ({ bonus, amountOverride, currencyCode, firstClaim } = {}) => {
    if (!bonus) return;
    const bonusIds = bonus.id
      ?.toString()
      ?.split(',')
      ?.map((id) => Number(id.trim()))
      ?.filter((id) => !Number.isNaN(id));

    const normalizedAmount = amountOverride ?? bonus.amount;
    const payload = {
      bonusId: bonusIds,
      amount: normalizedAmount,
      bonusType: bonus.type,
    };

    const resolvedCurrencyCode = (currencyCode || userCurrencyCode || '').toUpperCase();

    if (resolvedCurrencyCode) {
      payload.currencyCode = resolvedCurrencyCode;
    }

    dispatch(claimBonusStart(payload));
    if (firstClaim) {
      dispatch(updateProfileStart({ currencyCode: resolvedCurrencyCode }));
    }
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
