/* eslint-disable array-bracket-spacing */
import { useCallback, useEffect, useState } from 'react';
import Decimal from 'decimal.js-light';
import { useMediaQuery } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { TRANSACTION_LIMIT } from '../../../../constants';
import { claimBonusStart, getBonusesStart } from '../../../../redux-saga/bonus/bonus.redux';
import notify from '../../../../helpers/notify.helpers';

const useBonus = () => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'));
  const { bonuses, count, loading, claimSuccess, claimingBonus } = useSelector((state) => state.bonuses);
  const istncAcceptanceSuccess = useSelector((state) => state.depositBonus.istncAcceptanceSuccess);
  const pageCount = Math.ceil(new Decimal(Number(count || 0)).dividedBy(TRANSACTION_LIMIT || 1));
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();
  // const [openClaimForm, setOpenClaimForm] = useState(false);
  // const [bonusData, SetBonusData] = useState(0);

  const fetchBonuses = useCallback(() => {
    dispatch(
      getBonusesStart({
        pageNo: 1,
        limit: TRANSACTION_LIMIT,
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (istncAcceptanceSuccess) {
      dispatch(
        getBonusesStart({
          pageNo: 1,
          limit: TRANSACTION_LIMIT,
        })
      );
    }
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [istncAcceptanceSuccess]);

  useEffect(() => {
    console.log('claimSuccess', claimSuccess);
    if (claimSuccess) {
      fetchBonuses();
      // setOpenClaimForm(false);
    }
  }, [claimSuccess, fetchBonuses]);

  useEffect(() => {
    fetchBonuses();
  }, []);

  const handlePageChange = (event, value) => {
    dispatch(
      getBonusesStart({
        page: value,
        limit: TRANSACTION_LIMIT,
      })
    );
    setPage(value);
  };

  const handleBonusClaim = (bonus) => {
    if (bonus?.status?.toLowerCase()?.includes('claiming')) {
      // setOpenClaimForm(true);
      // SetBonusData({
      //   userBonusId: Number(bonus?.userBonusId),
      //   claimedAmount: Number(bonus?.bonusAmount || '0')?.toFixed(2),
      // });
      dispatch(claimBonusStart({ userBonusId: Number(bonus?.userBonusId) }));
    } else {
      notify('ERROR', 'You are not eligible to claim');
    }
  };

  return {
    bonuses,
    pageCount,
    loading,
    page,
    isDesktop,
    handlePageChange,
    claimSuccess,
    fetchBonuses,
    claimingBonus,
    handleBonusClaim,
  };
};

export default useBonus;
