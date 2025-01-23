/* eslint-disable array-bracket-spacing */
import { useEffect, useState } from 'react';
import { useMediaQuery } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import Decimal from 'decimal.js-light';
import { TRANSACTION_LIMIT } from '../../../../constants';
import notify from '../../../../helpers/notify.helpers';
import { getTransactionsStart } from '../../../../redux-saga/transactionReport/transactionReport.redux';

const initialState = {
  startDate: null,
  endDate: null,
  transactionType: 'credit',
  paymentGateway: '',
  status: '',
};

const useTransaction = (t) => {
  const [openFilter, setOpenFilter] = useState(false);
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'));
  const { transactions, count, loading } = useSelector((state) => state.transactionReport);
  const pageCount = Math.ceil(new Decimal(Number(count)).dividedBy(TRANSACTION_LIMIT));
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();
  const [txnFilters, setTxnFilters] = useState(initialState);

  const toggleMobileFilters = () => {
    setOpenFilter((current) => !current);
  };

  const resetData = () => {
    if (!isDesktop) {
      toggleMobileFilters();
    }
    dispatch(
      getTransactionsStart({
        limit: TRANSACTION_LIMIT,
        pageNo: 1,
        transactionType: initialState.transactionType,
      })
    );
    setTxnFilters(initialState);
  };

  useEffect(() => {
    dispatch(
      getTransactionsStart({
        pageNo: 1,
        limit: TRANSACTION_LIMIT,
        transactionType: initialState.transactionType,
      })
    );
  }, [dispatch]);

  const transactionFilters = () => {
    const filters = {};
    filters.transactionType = txnFilters.transactionType;
    if (txnFilters.paymentGateway) {
      filters.paymentGateway = txnFilters.paymentGateway;
    }

    if (txnFilters.status) {
      filters.status = txnFilters.status;
    }

    if (txnFilters.startDate) {
      filters.startDate = dayjs(txnFilters.startDate).toISOString();
      const endD = txnFilters?.endDate ? txnFilters?.endDate : txnFilters?.startDate;
      filters.endDate = dayjs(endD).endOf('day').toISOString();
    }
    // if (txnFilters.endDate) {
    //   filters.endDate = dayjs(txnFilters.endDate).endOf('day').toISOString();
    // }
    if (filters.startDate && (filters.startDate === 'Invalid Date' || !dayjs(txnFilters.startDate).isValid())) {
      notify('ERROR', t('COMMON.INVALID_START_DATE'));
      return { error: true };
    }
    if (filters.endDate && (filters.endDate === 'Invalid Date' || !dayjs(filters.endDate).isValid())) {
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
      getTransactionsStart({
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
    dispatch(getTransactionsStart({ ...filters, page: 1, limit: TRANSACTION_LIMIT }));
    setPage(1);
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
  };
};

export default useTransaction;
