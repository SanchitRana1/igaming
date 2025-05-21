/* eslint-disable no-unused-vars */
import { Box, Button, Card, CardContent, CircularProgress, Skeleton, SvgIcon, Typography } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import { getCashoutStart, getMyBetsStart } from '../../../../redux-saga/sportsbook/myBets/myBets.redux';
import { BET_FILTER, BET_SETTLEMENT_STATUS, BET_STATUS } from '../../../../utils/constants';
import { compareInString } from '../../../../helpers/helper';
import { checkIs2Column, getOddName } from '../../../../helpers/sportsBookHelper';
import OutcomePrice from '../../../../pages/Sportsbook/shared/OutcomePrice';
// import { CheckOnlyIcon, CloseXIcon, CopyIcon } from '../../../../assets/icons';
import notify from '../../../../helpers/notify.helpers';
// import CashoutBtn from '../../../../pages/Sportsbook/OldCode/MyBets/CashoutBtn';
import OpenBetsLoader from './OpenBetLoader';

const OpenBets = () => {
  const dispatch = useDispatch();
  const { openBetsLoading, openBets, openBetsCount, error, loadMoreLoading } = useSelector(
    (state) => state.sportsbook.myBets
  );
  const { t } = useTranslation();
  const page = useRef(0);
  const observerTarget = useRef(null);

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

  const handleCashout = (betslipId) => {
    if (betslipId) {
      dispatch(getCashoutStart({ betslipId }));
    }
  };

  useEffect(() => {
    let obsTarget = null;
    let observer = null;
    if (page.current === 0) {
      dispatch(getMyBetsStart({ page: 1, limit: 10, openBets: true, initialLoading: true }));
      page.current += 1;
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            page.current += 1;
            const resObject = {
              page: page.current,
              limit: 10,
              loadMoreBets: page.current !== 1,
              openBets: true,
            };
            dispatch(getMyBetsStart(resObject));
          }
        },
        { threshold: 1 }
      );

      obsTarget = observerTarget.current;
      if (obsTarget) {
        observer.observe(obsTarget);
      }
      if ((openBetsCount !== -1 && openBets.length >= openBetsCount) || error === 'API_FAIL') {
        observer.unobserve(obsTarget);
      }
    }

    return () => {
      if (obsTarget && observer) {
        observer.unobserve(obsTarget);
      }
    };
  }, [observerTarget, dispatch, error, openBetsCount, openBets]);

  return (
    <>
      {openBetsLoading ? (
        <OpenBetsLoader />
      ) : (
        openBets.map((transaction) => (
          <Card key={`${transaction?.betslipId}${transaction?.createdAt}`} className="betslip-card">
            <CardContent>
              <Box className="text-box">
                <Box className="text-area-head">
                  <Box className="text-area-container">
                    <Typography variant="body2">
                      {compareInString(transaction?.betType, '1') ? 'Single' : 'Combo'}{' '}
                    </Typography>
                    <Typography className="text-area-bettype" variant="body2">
                      {dayjs(transaction.createdAt).format('MMMM Do, YYYY HH:mm')}
                    </Typography>
                  </Box>
                  <Typography className="text-area-bettype-status" variant="subtitle1">
                    {BET_STATUS?.[transaction?.settlementStatus] || ''}
                  </Typography>
                </Box>

                <Box>
                  <Box className={!compareInString(transaction?.betType, '1') ? 'bets-scroll' : ''}>
                    {transaction?.bets?.map((bet) => {
                      const { is2Column } = checkIs2Column(bet?.market?.specifier);
                      const oddName = getOddName(
                        bet?.outcome?.marketOutcome?.outcomeName.en,
                        bet?.outcome?.specialBetValue,
                        is2Column
                      );
                      return (
                        <Box className="game-container-head" key={`${bet.betId} ${bet?.awayTeamId} ${bet.outcomeId}`}>
                          <Box className="game-container">
                            <Typography variant="subtitle1" className="text-1 bet-sport-tag">
                              <SvgIcon component="div" className="icon-box">
                                {bet?.sport?.imageUrl ? (
                                  <img src={bet?.sport?.imageUrl} alt="" width="14px" height="14px" />
                                ) : null}
                              </SvgIcon>

                              <Typography>{bet?.sport?.sportName?.en}</Typography>
                            </Typography>
                            <Typography>{bet?.tournament?.tournamentName?.en}</Typography>
                            <Typography className="bet-home-teams">
                              {`${bet?.homeTeam?.teamName?.en || ''} - ${bet?.awayTeam?.teamName?.en || ''}`}
                            </Typography>

                            <Typography>
                              {oddName}
                              <span>
                                <OutcomePrice oddValue={bet?.price} />
                              </span>
                            </Typography>

                            <Typography
                              variant="body1"
                              className="bet-id-tag"
                              onClick={() => copyBetslipId(bet?.betslipId, true)}
                            >
                              {/* <CopyIcon /> */}
                              CopyIcon
                              <Typography>{`ID - ${bet?.betslipId}`}</Typography>
                            </Typography>

                            {compareInString(bet?.settlementStatus, '1') ? (
                              <SvgIcon component="div" className="icon-box">
                                {/* <CheckOnlyIcon className="win-status" /> */}
                                CheckOnlyIcon
                              </SvgIcon>
                            ) : null}
                            {compareInString(bet?.settlementStatus, '0') ? (
                              <SvgIcon component="div" className="icon-box">
                                {/* <CloseXIcon className="loss-status" /> */}
                                CloseXIcon
                              </SvgIcon>
                            ) : null}
                          </Box>
                          <Typography variant="h6" className="status-text open-status">
                            {BET_SETTLEMENT_STATUS[`${bet?.settlementStatus}`]}
                          </Typography>

                          {/* <Typography variant="subtitle1" className="text-1">
                  F.C Barcelona
                </Typography>
                <Typography variant="subtitle2" className="text-2">
                  FC Barcelona - real madrid
                </Typography>
                <Typography variant="subtitle1" className="text-3">
                  @ 1.75
                </Typography> */}
                        </Box>
                      );
                    })}
                  </Box>
                  <Typography className="wager-amount" variant="h6">
                    <Typography>Wager</Typography>
                    <Typography>{` ${Number(transaction?.stake).toFixed(9) || ''} ${transaction.currency}`}</Typography>
                  </Typography>
                  {transaction?.cashoutAmount ? (
                    <Typography>
                      Cashout
                      {`${Number(transaction?.cashoutAmount).toFixed(9) || ''} ${transaction.currency}`}
                    </Typography>
                  ) : null}
                  {transaction?.settlementStatus === 'in_game' ? (
                    <Typography className="wager-amount">
                      <Typography>{transaction?.settlementStatus === 'won' ? 'Win' : 'Possible Win'}</Typography>
                      <Typography>{`${Number(transaction?.possibleWinAmount).toFixed(9) || '-'} ${transaction.currency}`}</Typography>
                    </Typography>
                  ) : null}
                  {transaction?.settlementStatus === 'won' ? (
                    <Typography>
                      Win
                      {`${Number(transaction?.creditAmount || 0).toFixed(9) || '-'} ${transaction.currency}`}
                    </Typography>
                  ) : null}
                  {transaction?.settlementStatus === 'half_lost' || transaction?.settlementStatus === 'half_won' ? (
                    <Typography>
                      {transaction?.settlementStatus === 'half_lost' ? 'Refund' : 'Win'}
                      {`${Number(transaction?.creditAmount || 0).toFixed(9) || '-'} ${transaction.currency}`}
                    </Typography>
                  ) : null}
                  <Box className="cashout-button-container">
                    {/* {transaction.settlementStatus === BET_FILTER.IN_GAME ? (
                      <CashoutBtn handleCashout={handleCashout} betslipId={transaction?.betslipId} t={t} />
                    ) : null} */}
                    <Button
                      onClick={() => copyBetslipId(transaction?.betslipId, false)}
                      endIcon="CopyIcon"
                      className="copy-btn"
                    >
                      {transaction?.betslipId}
                    </Button>
                  </Box>
                </Box>
              </Box>
              {/* <Box className="amount-box">
            <Typography variant="subtitle1" className="text-1">
              $
            </Typography>
            <Typography variant="subtitle2" className="text-2">
              24
            </Typography>
          </Box> */}
            </CardContent>
          </Card>
        ))
      )}
      <span style={{ margin: '25px 0 25px 0' }} ref={observerTarget}>
        &nbsp;
      </span>
      {loadMoreLoading ? <OpenBetsLoader /> : null}
    </>
  );
};

export default OpenBets;
