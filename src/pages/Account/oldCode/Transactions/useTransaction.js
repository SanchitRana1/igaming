import { useEffect, useState } from 'react';
import { useMediaQuery } from '@mui/material';
import Decimal from 'decimal.js-light';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import { getCasinoTransactionsStart } from '../../../../redux-saga/casino/casinoTransaction/casinoTransaction.redux';
import { TRANSACTION_LIMIT } from '../../../../constants';
import notify from '../../../../helpers/notify.helpers';

const initialState = {
  startDate: null,
  endDate: null,
  actionType: 'all',
};

const useTransaction = (t) => {
  const [ openFilter, setOpenFilter ] = useState(false);
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'));
  const { transactions, count, loading } = useSelector((state) => state.casino.casinoTransaction);
  const pageCount = Math.ceil(new Decimal(Number(count)).dividedBy(TRANSACTION_LIMIT));
  const [ page, setPage ] = useState(1);
  const dispatch = useDispatch();
  const [ txnFilters, setTxnFilters ] = useState(initialState);

  const toggleMobileFilters = () => {
    setOpenFilter((current) => !current);
  };

  const resetData = () => {
    if (!isDesktop) {
      toggleMobileFilters();
    }
    dispatch(
      getCasinoTransactionsStart({
        limit: TRANSACTION_LIMIT,
        pageNo: 1,
        actionType: initialState.actionType,
      })
    );
    setTxnFilters(initialState);
  };

  useEffect(() => {
    dispatch(
      getCasinoTransactionsStart({
        pageNo: 1,
        limit: TRANSACTION_LIMIT,
        actionType: 'all',
      })
    );
  }, [ dispatch ]);

  const transactionFilters = () => {
    const filters = {};
    filters.actionType = txnFilters.actionType;
    if (txnFilters.startDate) {
      filters.startDate = dayjs(txnFilters.startDate).toISOString();
    }
    if (txnFilters.endDate) {
      filters.endDate = dayjs(txnFilters.endDate).endOf('day').toISOString();
    }
    if (filters.startDate && (filters.startDate === 'Invalid Date' || !dayjs(txnFilters.startDate).isValid())) {
      notify('ERROR', t('COMMON.INVALID_START_DATE'));
      return { error: true };
    }
    if (filters.endDate && (filters.endDate === 'Invalid Date' || !dayjs(txnFilters.endDate).isValid())) {
      notify('ERROR', t('COMMON.INVALID_END_DATE'));
      return { error: true };
    }
    return { filters };
  };

  const handlePageChange = (event, value) => {
    const { filters = null, error = null } = transactionFilters();
    if (error) {
      return;
    }
    dispatch(
      getCasinoTransactionsStart({
        ...filters,
        page: value,
        limit: TRANSACTION_LIMIT,
      })
    );
    setPage(value);
  };

  const handleShowBtn = () => {
    const { filters = null, error = null } = transactionFilters();
    if (error) {
      return;
    }
    if (!isDesktop) {
      toggleMobileFilters();
    }
    dispatch(getCasinoTransactionsStart({ ...filters, page: 1, limit: TRANSACTION_LIMIT }));
    setPage(1);
  };

  const handleThisWeekDate = () => {
    const startOfWeek = dayjs().startOf('week');
    const endOfWeek = dayjs().endOf('day');

    setTxnFilters((current) => ({
      ...current,
      startDate: startOfWeek,
      endDate: endOfWeek,
    }));

    dispatch(
      getCasinoTransactionsStart({
        startDate: startOfWeek.toISOString(),
        endDate: endOfWeek.toISOString(),
        page: 1,
        limit: TRANSACTION_LIMIT,
        actionType: txnFilters.actionType,
      })
    );
  };

  return {
    transactions,
    pageCount,
    loading,
    page,
    txnFilters,
    openFilter,
    isDesktop,
    handleShowBtn,
    setTxnFilters,
    handlePageChange,
    resetData,
    toggleMobileFilters,
    handleThisWeekDate,
  };
};

export default useTransaction;
