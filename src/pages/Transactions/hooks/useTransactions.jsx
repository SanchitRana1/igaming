/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserTransactionStart } from '../../../redux-saga/transactions/transactions.redux';

const useTransactions = () => {
  const linkTabs = [
    { label: 'Deposit', value: 3 },
    { label: 'Withdraw', value: 4 },
    { label: 'SportsBook', value: 0 },
  ];
  const initialStartDate = useMemo(() => new Date(new Date().setDate(new Date().getDate() - 7)), []);
  const initialEndDate = useMemo(() => new Date(), []);

  const dispatch = useDispatch();
  const { userTransactionData, userTransactionLoading } = useSelector((state) => state.transaction);

  const transactions = userTransactionData?.transactionList || [];
  const totalPages = userTransactionData?.totalPages || 1;

  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const [numberOfRecords, setNumberOfRecords] = useState(10);
  const [page, setPage] = useState(1);
  const [date, setDate] = useState({
    startDate: initialStartDate,
    endDate: initialEndDate,
  });

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
    setPage(1);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    dispatch(
      getUserTransactionStart({
        startDate: date.startDate,
        endDate: date.endDate,
        limit: numberOfRecords,
        page,
        transactionType: activeTab,
      })
    );
  }, [date, page, numberOfRecords, activeTab, dispatch]);

  return {
    activeTab,
    transactions,
    totalPages,
    page,
    userTransactionLoading,
    linkTabs,
    date,
    setDate,
    handleTabChange,
    handlePageChange,
  };
};

export default useTransactions;
