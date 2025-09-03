import { useDispatch, useSelector } from 'react-redux';
import { getBonusesStart, claimBonusStart } from '../../../../../redux-saga/bonus/bonus.redux';

const useRewardDropdown = () => {
  const dispatch = useDispatch();

  const {
    loading: userBonusLoading,
    bonuses: userBonusesFromState,
    error: userBonusError,
    claimLoading,
    claimingBonus,
  } = useSelector((state) => state.bonuses);

  const { isLoggedIn } = useSelector((state) => state.auth);

  const fetchBonuses = () => {
    if (isLoggedIn && !userBonusLoading && !claimLoading) {
      dispatch(getBonusesStart());
    }
  };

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

  const formatBonusData = (bonuses) =>
    bonuses?.map((bonus) => ({
      id: bonus.id,
      titleText: getTitleByType(bonus.type),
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
    fetchBonuses,
    handleClaimBonus,
  };
};

export default useRewardDropdown;
