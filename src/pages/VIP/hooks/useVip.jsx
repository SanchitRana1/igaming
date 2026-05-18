// import {
//   // useEffect,
//   // useMemo,  useState
//   // useRef,
// } from 'react';
import {
  useSelector,
  //  useSelector
} from 'react-redux';
import LevelOneIcon from '../../../assets/icons/Level-One';
import LevelTwoIcon from '../../../assets/icons/Level-Two';
import LevelThreeIcon from '../../../assets/icons/Level-Three';
import LevelFourIcon from '../../../assets/icons/Level-Four';
import LevelFiveIcon from '../../../assets/icons/Level-Five';
import LevelSixIcon from '../../../assets/icons/Level-Six';

const useVip = () => {
  const { allVipRanks, vipUser, allVipSubcategories, allVipSubcategoriesLoading, allVipRanksLoading, vipUserLoading } =
    useSelector((state) => state.vip);

  // const prevVipUserRef = useRef(vipUser);

  // useEffect(() => {
  //   if (!allVipRanks) {
  //     dispatch(fetchAllVipRanksStart());
  //   }
  // }, [allVipRanks, dispatch]);

  // useEffect(() => {
  //   if (!allVipSubcategories) {
  //     dispatch(fetchAllVipSubcategoriesStart());
  //   }
  // }, [allVipSubcategories, dispatch]);

  // // Fetch vip user when logged in OR when vipUser changes
  // useEffect(() => {
  //   if (isLoggedIn) {
  //     // if (!prevVipUserRef.current || !isEqual(prevVipUserRef.current, vipUser)) {
  //     dispatch(fetchVipUserStart());
  //     // prevVipUserRef.current = vipUser;
  //     // }
  //   }
  // }, [isLoggedIn, vipUser?.progress, dispatch]);

  const getIcon = (level) => {
    const icons = {
      1: LevelOneIcon,
      2: LevelTwoIcon,
      3: LevelThreeIcon,
      4: LevelFourIcon,
      5: LevelFiveIcon,
      6: LevelSixIcon,
    };
    return icons[level] || LevelOneIcon; // Default to LevelOneIcon if level is out of range
  };

  const formatCurrency = (value) => {
    if (!value) return '';
    // Remove all characters except numbers and decimal
    const cleaned = value.toString().replace(/[^\d.]/g, '');
    const [integerPart, decimalPart] = cleaned.split('.');

    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return decimalPart ? `$ ${formattedInteger}.${decimalPart} USD` : `$ ${formattedInteger} USD`;
  };

  return {
    allVipRanks,
    vipUser,
    allVipSubcategories,
    allVipSubcategoriesLoading,
    allVipRanksLoading,
    vipUserLoading,
    getIcon,
    formatCurrency,
  };
};

export default useVip;
