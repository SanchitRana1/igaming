import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import {
  getCasinoTransactionStart,
  getUserTransactionStart,
  getSportsbookTransactionStart,
  getBonusTransactionStart,
  getBonusWageringTransactionStart,
} from '@reduxSaga/transactions/transactions.redux';
// import { isSportsbookEnabledForUser } from '@utils/sportsbookAccess';
import { bonusOptionList, casinoOptionList, depositOptionList, sportsbookOptionList } from '../constant';
import { isSportsbookEnabledForUser } from '../../../helpers/sportsBookHelper';

dayjs.extend(localizedFormat);
dayjs.extend(utc);
dayjs.extend(timezone);
const useTransactions = (activeTab, setActiveTab, page, setPage) => {
  const { t } = useTranslation();
  const { userData } = useSelector((state) => state.profile);
  const { loginData } = useSelector((state) => state.auth);
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  const sportsEnabled = isSportsbookEnabledForUser(environment, userData || loginData, waitListUserName);

  const linkTabs = useMemo(
    () => [
      { label: t('deposit'), value: 3 },
      { label: t('withdraw'), value: 4 },
      ...(sportsEnabled ? [{ label: t('SportsBook'), value: 0 }] : []),
      { label: t('casino'), value: 'casino' },
      { label: t('Bonus'), value: 23 },
      { label: t('BonusWagering'), value: 'bonuswagering' },
    ],
    [sportsEnabled, t]
  );

  const initialStartDate = useMemo(() => dayjs().subtract(7, 'day').startOf('day').toDate(), []);
  const initialEndDate = useMemo(() => dayjs().endOf('day').toDate(), []);
  const [transactionType, setTransactionType] = useState('all');

  const dispatch = useDispatch();
  const { userTransactionData, userTransactionLoading } = useSelector((state) => state.transaction);

  const transactions = userTransactionData?.transactionList || [];
  const totalPages = userTransactionData?.totalPage || 1;

  const [numberOfRecords, setNumberOfRecords] = useState(10);
  const [date, setDate] = useState({
    startDate: initialStartDate,
    endDate: initialEndDate,
  });

  const skipNextDispatch = useRef(false);
  const prevFilterRef = useRef({ transactionType, date });

  const validateDate = (dateValue) => dayjs(dateValue).isValid();

  const handleTabChange = (_, newValue) => {
    if (newValue === activeTab) return; // prevent duplicate fetch
    setActiveTab(newValue);
    setPage(1);

    if (!validateDate(date.startDate) || validateDate(date.endDate) || dayjs(date.startDate).isAfter(date.endDate)) {
      setDate({ startDate: initialStartDate, endDate: initialEndDate });
    }
  };
  const isClearDisabled = useMemo(
    () =>
      dayjs(date.startDate).isSame(initialStartDate, 'minute') &&
      dayjs(date.endDate).isSame(initialEndDate, 'minute') &&
      transactionType === 'all',
    [date, transactionType, initialStartDate, initialEndDate]
  );

  const handleFilterClear = () => {
    setPage(1);
    setDate({ startDate: initialStartDate, endDate: initialEndDate });
    setTransactionType('all');
  };

  // on filter change, set page to 1
  useEffect(() => {
    const prev = prevFilterRef.current;
    const filtersChanged =
      prev.transactionType !== transactionType ||
      !dayjs(prev.date.startDate).isSame(date.startDate) ||
      !dayjs(prev.date.endDate).isSame(date.endDate);

    if (filtersChanged) {
      prevFilterRef.current = { transactionType, date };
      if (page !== 1) {
        skipNextDispatch.current = true;
        setPage(1);
      }
    }
  }, [transactionType, date.startDate, date.endDate]);

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0 }); // Scroll to top on page change
  };
  const renderTransactionTypeList = useMemo(() => {
    setTransactionType('all');
    let transactionTypeOption = [];
    if (activeTab === 2) transactionTypeOption = [...sportsbookOptionList];
    if (activeTab === 3 || activeTab === 4) transactionTypeOption = [...depositOptionList];
    if (activeTab === 'casino') transactionTypeOption = [...casinoOptionList];
    if (activeTab === 23) transactionTypeOption = [...bonusOptionList];
    return transactionTypeOption.map((item) => ({ ...item, label: item.label }));
  }, [activeTab]);

  useEffect(() => {
    if (!validateDate(date.startDate) || !validateDate(date.endDate) || !activeTab) return;

    // Skip this run triggered by old filters and page value
    if (skipNextDispatch.current) {
      skipNextDispatch.current = false;
      return;
    }

    const formattedDates = {
      startDate: dayjs(date.startDate).local().format('YYYY-MM-DD HH:mm:ss'),
      endDate: dayjs(date.endDate).local().format('YYYY-MM-DD HH:mm:ss'),
    };

    if (activeTab === 'casino') {
      dispatch(
        getCasinoTransactionStart({
          ...formattedDates,
          limit: numberOfRecords,
          page,
          status: transactionType !== 'all' ? transactionType : '',
        })
      );
    } else if (activeTab === 2) {
      dispatch(
        getSportsbookTransactionStart({
          ...formattedDates,
          limit: numberOfRecords,
          page,
          status: transactionType !== 'all' ? transactionType : '',
        })
      );
    } else if (activeTab === 23) {
      dispatch(
        getBonusTransactionStart({
          ...formattedDates,
          limit: numberOfRecords,
          page,
          transactionType: transactionType !== 'all' ? transactionType : '',
        })
      );
    } else if (activeTab === 'bonuswagering') {
      dispatch(getBonusWageringTransactionStart());
    } else {
      const params = {
        ...formattedDates,
        limit: numberOfRecords,
        page,
        transactionType: activeTab,
        ...(activeTab === 5
          ? { bonusType: transactionType !== 'all' ? transactionType : '' }
          : { status: transactionType !== 'all' ? transactionType : '' }),
      };

      dispatch(getUserTransactionStart(params));
    }
  }, [date, page, numberOfRecords, activeTab, transactionType, dispatch]);

  return {
    activeTab,
    transactions,
    totalPages,
    page,
    userTransactionLoading,
    linkTabs,
    date,
    transactionType,
    setTransactionType,
    setNumberOfRecords,
    setDate,
    handleTabChange,
    handlePageChange,
    renderTransactionTypeList,
    handleFilterClear,
    isClearDisabled,
  };
};

export default useTransactions;
