import { Box, Pagination } from '@mui/material';
import React from 'react';
import Decimal from 'decimal.js-light';
import { useDispatch, useSelector } from 'react-redux';
import { getMyBetsStart } from '../../../redux-saga/sportsbook/myBets/myBets.redux';
import { MY_BETS_TRANSACTION_LIMIT } from '../../../utils/constants';

const BetsPagination = ({ loaderRef }) => {
  const dispatch = useDispatch();
  const { loading, transactions, page, count } = useSelector((state) => state.sportsbook.myBets);
  const pageCount = Math.ceil(new Decimal(Number(count)).dividedBy(15));

  const handlePageChange = (event, value) => {
    loaderRef?.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    dispatch(getMyBetsStart({ page: value, limit: MY_BETS_TRANSACTION_LIMIT }));
  };

  return !loading ? (
    <Box justifyContent="center" alignItems="center" textAlign="center">
      <Pagination
        disabled={loading || !transactions.length}
        count={pageCount}
        color="primary"
        page={page}
        onChange={handlePageChange}
      />
    </Box>
  ) : null;
};

export default BetsPagination;
