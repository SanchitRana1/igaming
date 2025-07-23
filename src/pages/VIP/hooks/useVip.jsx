import {
  useEffect,
  // useMemo,  useState
  // useRef,
} from 'react';
import {
  useDispatch,
  useSelector,
  //  useSelector
} from 'react-redux';
// import { isEqual } from 'lodash';
import {
  fetchAllVipRanksStart,
  fetchAllVipSubcategoriesStart,
  fetchVipUserStart,
} from '../../../redux-saga/vip/vip.redux';
import LevelOneIcon from '../../../assets/icons/Level-One';
import LevelTwoIcon from '../../../assets/icons/Level-Two';
import LevelThreeIcon from '../../../assets/icons/Level-Three';
import LevelFourIcon from '../../../assets/icons/Level-Four';
import LevelFiveIcon from '../../../assets/icons/Level-Five';
import LevelSixIcon from '../../../assets/icons/Level-Six';

const useVip = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { allVipRanks, vipUser, allVipSubcategories, allVipSubcategoriesLoading, allVipRanksLoading, vipUserLoading } =
    useSelector((state) => state.vip);

  // const prevVipUserRef = useRef(vipUser);

  useEffect(() => {
    if (!allVipRanks) {
      dispatch(fetchAllVipRanksStart());
    }
  }, [allVipRanks, dispatch]);

  useEffect(() => {
    if (!allVipSubcategories) {
      dispatch(fetchAllVipSubcategoriesStart());
    }
  }, [allVipSubcategories, dispatch]);

  // Fetch vip user when logged in OR when vipUser changes
  useEffect(() => {
    if (isLoggedIn) {
      // if (!prevVipUserRef.current || !isEqual(prevVipUserRef.current, vipUser)) {
      dispatch(fetchVipUserStart());
      // prevVipUserRef.current = vipUser;
      // }
    }
  }, [isLoggedIn, vipUser?.progress, dispatch]);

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

  //   const { userTransactionData, userTransactionLoading } = useSelector((state) => state.transaction);

  //   const transactions = userTransactionData?.transactionList || [];
  //   const totalPages = userTransactionData?.totalPage || 1;

  //   const [numberOfRecords, setNumberOfRecords] = useState(10);
  //   const [date, setDate] = useState({
  //     startDate: initialStartDate,
  //     endDate: initialEndDate,
  //   });

  //   const skipNextDispatch = useRef(false);
  //   const prevFilterRef = useRef({ transactionType, date });

  //   const validateDate = (dateValue) => dayjs(dateValue).isValid();

  //   const handleTabChange = (_, newValue) => {
  //     if (newValue === activeTab) return; // prevent duplicate fetch
  //     setActiveTab(newValue);
  //     setPage(1);

  //     if (!validateDate(date.startDate) || validateDate(date.endDate) || dayjs(date.startDate).isAfter(date.endDate)) {
  //       setDate({ startDate: initialStartDate, endDate: initialEndDate });
  //     }
  //   };
  //   const isClearDisabled = useMemo(
  //     () =>
  //       dayjs(date.startDate).isSame(initialStartDate, 'minute') &&
  //       dayjs(date.endDate).isSame(initialEndDate, 'minute') &&
  //       transactionType === 'all',
  //     [date, transactionType, initialStartDate, initialEndDate]
  //   );

  //   const handleFilterClear = () => {
  //     setPage(1);
  //     setDate({ startDate: initialStartDate, endDate: initialEndDate });
  //     setTransactionType('all');
  //   };

  //   // on filter change, set page to 1
  //   useEffect(() => {
  //     const prev = prevFilterRef.current;
  //     const filtersChanged =
  //       prev.transactionType !== transactionType ||
  //       !dayjs(prev.date.startDate).isSame(date.startDate) ||
  //       !dayjs(prev.date.endDate).isSame(date.endDate);

  //     if (filtersChanged) {
  //       prevFilterRef.current = { transactionType, date };
  //       if (page !== 1) {
  //         skipNextDispatch.current = true;
  //         setPage(1);
  //       }
  //     }
  //   }, [transactionType, date.startDate, date.endDate]);

  //   const handlePageChange = (_, newPage) => {
  //     setPage(newPage);
  //     window.scrollTo({ top: 0 }); // Scroll to top on page change
  //   };
  //   const renderTransactionTypeList = useMemo(() => {
  //     setTransactionType('all');
  //     let transactionTypeOption = [];
  //     if (activeTab === 3 || activeTab === 4) transactionTypeOption = [...depositOptionList];
  //     if (activeTab === 'casino') transactionTypeOption = [...casinoOptionList];
  //     if (activeTab === 5) transactionTypeOption = [...bonusOptionList];
  //     return transactionTypeOption.map((item) => ({ ...item, label: item.label }));
  //   }, [activeTab]);

  //   useEffect(() => {
  //     if (!validateDate(date.startDate) || !validateDate(date.endDate) || !activeTab) return;

  //     // Skip this run triggered by old filters and page value
  //     if (skipNextDispatch.current) {
  //       skipNextDispatch.current = false;
  //       return;
  //     }

  //     const formattedDates = {
  //       startDate: dayjs(date.startDate).local().format('YYYY-MM-DD HH:mm:ss'),
  //       endDate: dayjs(date.endDate).local().format('YYYY-MM-DD HH:mm:ss'),
  //     };

  //     if (activeTab === 'casino') {
  //       dispatch(
  //         getCasinoTransactionStart({
  //           ...formattedDates,
  //           limit: numberOfRecords,
  //           page,
  //           status: transactionType !== 'all' ? transactionType : '',
  //         })
  //       );
  //     } else {
  //       const params = {
  //         ...formattedDates,
  //         limit: numberOfRecords,
  //         page,
  //         transactionType: activeTab,
  //         ...(activeTab === 5
  //           ? { bonusType: transactionType !== 'all' ? transactionType : '' }
  //           : { status: transactionType !== 'all' ? transactionType : '' }),
  //       };

  //       dispatch(getUserTransactionStart(params));
  //     }
  //   }, [date, page, numberOfRecords, activeTab, transactionType, dispatch]);

  return {
    // activeTab,
    // transactions,
    // totalPages,
    // page,
    // userTransactionLoading,
    // linkTabs,
    // date,
    // transactionType,
    // setTransactionType,
    // setNumberOfRecords,
    // setDate,
    // handleTabChange,
    // handlePageChange,
    // renderTransactionTypeList,
    // handleFilterClear,
    // isClearDisabled,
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
