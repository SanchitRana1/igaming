import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
// import { bonusOptionList, casinoOptionList, depositOptionList } from '../constant';
import { BET_FILTER, DATE_FILTER } from '../../../../utils/constants';
import { getCashoutStart, getMyBetsStart } from '../../../../redux-saga/sportsbook/myBets/myBets.redux';
import notify from '../../../../helpers/notify.helpers';

dayjs.extend(localizedFormat);
dayjs.extend(utc);
dayjs.extend(timezone);

const useTransactions = () => {
  const linkTabs = [
    { label: 'Open', value: BET_FILTER.IN_GAME },
    { label: 'Won', value: BET_FILTER.WON },
    { label: 'Lost', value: BET_FILTER.LOST },
    { label: 'Cashed Out', value: BET_FILTER.CASHOUT },
    { label: 'Refunded', value: BET_FILTER.REFUNDED },
    { label: 'Others', value: BET_FILTER.OTHERS },
  ];

  const initialStartDate = useMemo(() => dayjs().subtract(7, 'day').startOf('day').toDate(), []);
  const initialEndDate = useMemo(() => dayjs().endOf('day').toDate(), []);
  const [transactionType, setTransactionType] = useState('all');

  const dispatch = useDispatch();
  const { loading, transactions } = useSelector((state) => state.sportsbook.myBets);

  const totalPages = transactions?.totalPage || 1;

  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const [numberOfRecords, setNumberOfRecords] = useState(10);
  const [page, setPage] = useState(1);
  const [date, setDate] = useState({
    startDate: initialStartDate,
    endDate: initialEndDate,
  });

  const validateDate = (dateValue) => dayjs(dateValue).isValid();

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
    setPage(1);

    if (!validateDate(date.startDate) || !validateDate(date.endDate) || dayjs(date.startDate).isAfter(date.endDate)) {
      setDate({ startDate: initialStartDate, endDate: initialEndDate });
    }
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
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
            notify('SUCCESS', 'Bet Id copied', 'bottom-left');
          } else {
            notify('SUCCESS', 'Betslip Id copied', 'bottom-left');
          }
        })
        .catch(() => {
          notify('ERROR', 'Copy Failed', 'bottom-left');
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
    if (!validateDate(date.startDate) || !validateDate(date.endDate)) return;

    const formattedDates = {
      fromDate: dayjs(date.startDate).local().format('YYYY-MM-DD HH:mm:ss'),
      toDate: dayjs(date.endDate).local().format('YYYY-MM-DD HH:mm:ss'),
    };
    const params = {
      ...formattedDates,
      limit: numberOfRecords,
      page,
      settlementStatus: activeTab,
      dateFilter: transactionType,
    };
    dispatch(getMyBetsStart(params));
  }, [date, page, numberOfRecords, activeTab, transactionType, dispatch]);

  return {
    activeTab,
    transactions,
    totalPages,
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
