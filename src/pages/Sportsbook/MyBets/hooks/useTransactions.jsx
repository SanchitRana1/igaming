import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
// import { bonusOptionList, casinoOptionList, depositOptionList } from '../constant';
// import { isSportsbookEnabledForUser } from '@utils/sportsbookAccess';
import { BET_FILTER, DATE_FILTER } from '../../../../utils/constants';
import { getCashoutStart, getMyBetsStart, updatePage } from '../../../../redux-saga/sportsbook/myBets/myBets.redux';
import notify from '../../../../helpers/notify.helpers';
import { getAllCasinoBetsStart } from '../../../../redux-saga/casino/casinoBets/casinoBets.redux';
import { isSportsbookEnabledForUser } from '../../../../helpers/sportsBookHelper';

dayjs.extend(localizedFormat);
dayjs.extend(utc);
dayjs.extend(timezone);

const useTransactions = () => {
  const { t } = useTranslation();
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  // || process.env.NODE_ENV;

  const { userData } = useSelector((state) => state.profile);
  const { loginData } = useSelector((state) => state.auth);
  const sportsEnabled = isSportsbookEnabledForUser(environment, userData || loginData, waitListUserName);

  const linkTabs = useMemo(
    () => [{ label: t('casino'), value: 1 }, ...(sportsEnabled ? [{ label: t('sports'), value: 2 }] : [])],
    [sportsEnabled, t]
  );
  const filterOption = [
    { title: t('active'), value: BET_FILTER.IN_GAME },
    { title: t('settled'), value: BET_FILTER.SETTLED },
    // { title: 'Won', value: BET_FILTER.WON },
    // { title: 'Lost', value: BET_FILTER.LOST },
    // { title: 'Cashed Out', value: BET_FILTER.CASHOUT },
    // { title: 'Refunded', value: BET_FILTER.REFUNDED },
    // { title: 'Others', value: BET_FILTER.OTHERS },
  ];
  const initialStartDate = useMemo(() => dayjs().subtract(7, 'day').startOf('day').toDate(), []);
  const initialEndDate = useMemo(() => dayjs().endOf('day').toDate(), []);
  const [transactionType, setTransactionType] = useState('all');

  const dispatch = useDispatch();
  const { loading, transactions, totalPage } = useSelector((state) => state.sportsbook.myBets);
  const [activeFilter, setActiveFilter] = useState(filterOption[0]);
  // setting active filter value as per selected language
  useEffect(() => {
    setActiveFilter(filterOption.filter((option) => option.value === activeFilter?.value)[0]);
  }, [t]);
  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const [numberOfRecords, setNumberOfRecords] = useState(10);
  const [page, setPage] = useState(1);
  const [date, setDate] = useState({
    fromDate: initialStartDate,
    toDate: initialEndDate,
  });

  const validateDate = (dateValue) => dayjs(dateValue).isValid();

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
    setPage(1);
    dispatch(updatePage(newValue));
    if (!validateDate(date.fromDate) || !validateDate(date.toDate) || dayjs(date.fromDate).isAfter(date.toDate)) {
      setDate({ fromDate: initialStartDate, toDate: initialEndDate });
    }
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  const handleFilterChange = (newFilter) => {
    setPage(1);
    setActiveFilter(newFilter);
  };

  const handleCashout = (betslipId) => {
    if (betslipId) {
      dispatch(getCashoutStart({ betslipId }));
    }
  };
  const copyBetslipId = async (id, isBet) => {
    if (window.isSecureContext && navigator?.clipboard) {
      await navigator.clipboard
        .writeText(id)
        .then(() => {
          if (isBet) {
            notify('SUCCESS', t('betIdCopied'), 'bottom-left');
          } else {
            notify('SUCCESS', t('betslipIdCopied'), 'bottom-left');
          }
        })
        .catch(() => {
          notify('ERROR', t('copyFailed'), 'bottom-left');
        });
    }
  };
  // const renderTransactionTypeList = useMemo(() => {
  //   setTransactionType('all');
  //   let transactionTypeOption = [];
  //   if (activeTab === 3 || activeTab === 4) transactionTypeOption = [...depositOptionList];
  //   if (activeTab === 'casino') transactionTypeOption = [...casinoOptionList];
  //   else if (activeTab === 5) transactionTypeOption = [...bonusOptionList];
  //   const result = transactionTypeOption?.map((Items) => ({ ...Items, label: Items.label }));
  //   return result || [];
  // }, [activeTab]);
  useEffect(() => {
    if (activeTab === 2) {
      // if (!validateDate(date.fromDate) || !validateDate(date.toDate)) return;
      // const formattedDates = {
      //   fromDate: dayjs(date.fromDate).local().format('YYYY-MM-DD HH:mm:ss'),
      //   toDate: dayjs(date.toDate).local().format('YYYY-MM-DD HH:mm:ss'),
      // };
      const params = {
        // ...formattedDates,
        limit: numberOfRecords,
        page,
        settlementStatus: activeFilter?.value,
        dateFilter: transactionType,
      };
      dispatch(getMyBetsStart(params));
    } else if (activeTab === 1) {
      dispatch(getAllCasinoBetsStart({ page, limit: 10, isPage: 'mybet' }));
    }
  }, [date, page, numberOfRecords, activeTab, activeFilter?.value, transactionType, dispatch]);

  return {
    t,
    activeTab,
    activeFilter,
    setActiveFilter,
    handleFilterChange,
    filterOption,
    transactions,
    totalPage,
    page,
    loading,
    linkTabs,
    date,
    transactionType,
    DATE_FILTER,
    setTransactionType,
    setNumberOfRecords,
    setDate,
    handleTabChange,
    handlePageChange,
    handleCashout,
    // renderTransactionTypeList,
    copyBetslipId,
  };
};

export default useTransactions;
