import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  cashoutStart,
  getCashoutStart,
  // getCashoutStart,
  getMyBetsStart,
  startPoll,
} from '../../../../redux-saga/sportsbook/myBets/myBets.redux';
import OpenBetsLoader from './OpenBetLoader';
import { OpenBetsCardWrapper } from './style';
import MyBetsCard from '../../../../pages/Sportsbook/MyBets/components/MyBetsCard';
import BetsModalDialog from '../../../../pages/Sportsbook/MyBets/components/BetsModalDialog';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import { OpenBetsCardWrapper } from './style';

const OpenMyBets = ({ tabValue }) => {
  const dispatch = useDispatch();
  const { openBetsLoading, openBets, openBetsCount, error, loadMoreLoading, clearedOpenBets, cashoutLoading } =
    useSelector((state) => state.sportsbook.myBets);
  // const { betPlacedSuccess } = useSelector((state) => state.sportsbook.betslip);
  const { t } = useTranslation();
  const page = useRef(0);
  const observerTarget = useRef(null);
  const [slipId, setSlipId] = useState('');
  // const [confirmCashout, setConfirmCashout] = useState(false);
  const [openTransaction, setOpenTransaction] = useState(null);
  const [open, setOpen] = useState(false);

  const [confirmCashoutSlipId, setConfirmCashoutSlipId] = useState(null);
  const handleCashout = (betslipId, cashOutAmount) => {
    if (betslipId) {
      if (confirmCashoutSlipId === betslipId) {
        dispatch(cashoutStart({ betslipId, cashOutAmount, feedProvider: '1' }));
        setConfirmCashoutSlipId(null);
      } else {
        dispatch(getCashoutStart({ betslipId }));
        setSlipId(betslipId);
        setConfirmCashoutSlipId(betslipId);
      }
    }
  };
  const handleOpen = (transaction) => {
    setOpen(true);
    setOpenTransaction(transaction);
  };
  const handleClose = () => {
    setOpen(false);
  };

  // const copyBetslipId = async (id, isBet) => {
  //   if (window.isSecureContext && navigator?.clipboard) {
  //     await navigator.clipboard
  //       .writeText(id)
  //       .then(() => {
  //         openSuccessToaster({ message: isBet ? 'Bet Id copied' : 'Betslip Id copied' });
  //       })
  //       .catch(() => {
  //         openErrorToaster({ message: 'Copy Failed' });
  //       });
  //   }
  // };
  useEffect(() => {
    if (page.current !== 0) {
      if (tabValue === 3) {
        dispatch(
          getMyBetsStart({ page: 1, limit: 10, openBets: true, initialLoading: true, settlementStatus: 'settled' })
        );
        // return null;
      } else {
        dispatch(getMyBetsStart({ page: 1, limit: 10, openBets: true, initialLoading: true }));
      }
    }
  }, [tabValue]);
  console.log('page.current', page.current);
  useEffect(() => {
    let obsTarget = null;
    let observer = null;
    // if (betPlacedSuccess) {
    //   page.current = 0;
    //   dispatch(getMyBetsStart({ page: 1, limit: 10, openBets: true, initialLoading: true }));
    // }

    if (clearedOpenBets) return undefined;

    if (page.current === 0) {
      dispatch(getMyBetsStart({ page: 1, limit: 10, openBets: true, initialLoading: true }));
      page.current += 1;
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            page.current += 1;
            dispatch(
              getMyBetsStart({
                page: page.current,
                limit: 10,
                loadMoreBets: true,
                openBets: true,
              })
            );
          }
        },
        { threshold: 1 }
      );

      obsTarget = observerTarget.current;
      if (obsTarget) observer.observe(obsTarget);
      if ((openBetsCount !== -1 && openBets.length >= openBetsCount) || error === 'API_FAIL') {
        observer?.unobserve(obsTarget);
      }
    }

    return () => {
      if (observer && typeof observer.disconnect === 'function') {
        observer.disconnect();
      }
    };
  }, [observerTarget, dispatch, error]);

  useEffect(() => {
    if (!openBets?.length) return;

    openBets.forEach((transaction) => {
      transaction?.Bets?.forEach((bet) => {
        const betDetails = {
          matchId: bet?.matchId,
          sportId: bet?.sportId,
          tournamentId: bet?.tournamentId,
          marketId: bet?.marketId,
          outcomeId: bet?.outcomeId,
          providerOutcomeId: bet?.providerOutcomeId,
          specialBetValue: bet?.specialBetValue,
          matchMarketId: bet?.matchMarketId,
        };

        if (betDetails.matchId && betDetails.marketId && betDetails.outcomeId) {
          dispatch(startPoll({ betDetails }));
        }
      });
    });
  }, [openBets]);

  return (
    <>
      <OpenBetsCardWrapper className="open-bets-card-wrapper">
        {openBetsLoading ? (
          <OpenBetsLoader />
        ) : openBets?.length === 0 ? (
          t('emptyBetSlipText')
        ) : (
          openBets?.map((transaction) => (
            <MyBetsCard
              openCashoutModal={handleOpen}
              transaction={transaction}
              handleCashout={handleCashout}
              cashoutLoading={cashoutLoading}
              slipId={slipId}
              confirmCashoutSlipId={confirmCashoutSlipId}
            />
          ))
        )}
        <Box ref={observerTarget}>{loadMoreLoading ? <Box>Loading More...</Box> : null}</Box>
      </OpenBetsCardWrapper>

      <CustomModalDialog
        fullWidth
        maxWidth="sm"
        open={open}
        onClose={handleClose}
        dialogTitleContent={
          <Typography variant="h1" className="dialog-title-text">
            Bet
          </Typography>
        }
      >
        <BetsModalDialog transaction={openTransaction} />
      </CustomModalDialog>
    </>
  );
};

export default OpenMyBets;
