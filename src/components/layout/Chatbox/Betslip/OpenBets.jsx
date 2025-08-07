import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, Card, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import {
  cashoutStart,
  // getCashoutStart,
  getMyBetsStart,
  startPoll,
} from '../../../../redux-saga/sportsbook/myBets/myBets.redux';
import { BET_STATUS, BET_SETTLEMENT_STATUS } from '../../../../utils/constants';
import { compareInString } from '../../../../helpers/helper';
import { checkIs2Column, getOddName } from '../../../../helpers/sportsBookHelper';
import OutcomePrice from '../../../../pages/Sportsbook/shared/OutcomePrice';
import OpenBetsLoader from './OpenBetLoader';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import OpenBetsCardWrapper from './style';
import CopyIcon from '../../../../assets/icons/Copy';
import { openErrorToaster, openSuccessToaster } from '../../../../network/interceptors/handlers/toaster.helpers';

const calculateCashoutAmount = (bet, stake) => {
  const currentOdds = bet?.outcome?.odd;
  const initialOdds = bet?.price;
  const decimalPercentage = 10 / 100;
  if (!currentOdds || !initialOdds || !stake) return 0;

  const baseValue = (currentOdds * stake) / initialOdds;
  const fee = decimalPercentage * baseValue;
  const formattedPayoutValue = baseValue - fee;

  return Number(formattedPayoutValue.toFixed(9));
};

const OpenBets = () => {
  const dispatch = useDispatch();
  const { openBetsLoading, openBets, openBetsCount, error, loadMoreLoading, clearedOpenBets, cashoutLoading } =
    useSelector((state) => state.sportsbook.myBets);
  const { betPlacedSuccess } = useSelector((state) => state.sportsbook.betslip);
  const { t } = useTranslation();
  const page = useRef(0);
  const observerTarget = useRef(null);
  const [slipId, setSlipId] = useState('');
  const [confirmCashout, setConfirmCashout] = useState(false);
  const handleCashout = (betslipId, cashOutAmount) => {
    if (betslipId) {
      setSlipId(betslipId);
      if (confirmCashout) {
        dispatch(cashoutStart({ betslipId, cashOutAmount, feedProvider: '1' }));
        setConfirmCashout(false);
      } else {
        setConfirmCashout(true);
      }
    }
  };

  const copyBetslipId = async (id, isBet) => {
    if (window.isSecureContext && navigator?.clipboard) {
      await navigator.clipboard
        .writeText(id)
        .then(() => {
          openSuccessToaster({ message: isBet ? 'Bet Id copied' : 'Betslip Id copied' });
        })
        .catch(() => {
          openErrorToaster({ message: 'Copy Failed' });
        });
    }
  };

  useEffect(() => {
    let obsTarget = null;
    let observer = null;

    if (betPlacedSuccess) {
      page.current = 1;
      dispatch(getMyBetsStart({ page: 1, limit: 10, openBets: true, initialLoading: true }));
    }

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
  }, [observerTarget, dispatch, error, betPlacedSuccess]);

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
    <OpenBetsCardWrapper className="open-bets-card-wrapper">
      {openBetsLoading ? (
        <OpenBetsLoader />
      ) : openBets.length === 0 ? (
        t('emptyBetSlipText')
      ) : (
        openBets.map((transaction) => (
          <Card className="open-bets-card" key={`${transaction?.betslipId}${transaction?.createdAt}`}>
            <Box className="card-header">
              <Typography variant="h5" className="heading-text">
                {compareInString(transaction?.betType, '1') ? 'Single' : 'Combo'}
              </Typography>

              <Typography variant="h6" className="date-time-text">
                <Typography component="span" className="date-time">
                  {dayjs(transaction.createdAt).format('MMMM D, YYYY HH:mm')}
                </Typography>
                <Typography component="span" className="status">
                  {BET_STATUS?.[transaction?.settlementStatus] || ''}
                </Typography>
              </Typography>
            </Box>

            <Box className="card-body">
              <Box className="open-game-wrap">
                {transaction?.Bets?.map((bet) => {
                  const { is2Column } = checkIs2Column(bet?.market?.specifier);
                  const oddName = getOddName(
                    null,
                    bet?.outcome?.marketOutcome?.outcomeName.en,
                    bet?.outcome?.specialBetValue,
                    is2Column
                  );
                  return (
                    <Box className="open-game-box" key={`${bet.betId} ${bet?.awayTeamId} ${bet.outcomeId}`}>
                      <Box className="game-info-box">
                        <Typography variant="h6" className="status-text open-status">
                          {BET_SETTLEMENT_STATUS[`${bet?.settlementStatus}`]}
                        </Typography>

                        <Box className="bet-id-box">
                          <Typography component="span" className="id-text">{`ID - ${bet?.betslipId}`}</Typography>
                          <CopyIcon onClick={() => copyBetslipId(bet?.betslipId)} className="copy-icon" />
                        </Box>
                      </Box>

                      <Box className="team-odds-box">
                        <Typography variant="h6" className="team-name">
                          {bet?.homeTeam?.teamName?.en || ''} & <br />
                          {bet?.awayTeam?.teamName?.en || ''}
                        </Typography>

                        <Typography className="team-odd-text-box">
                          <Typography component="span">{oddName}</Typography>
                          <Typography component="span" className="odds-value-text">
                            <OutcomePrice oddValue={bet?.price} />
                          </Typography>
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              <Box className="cashout-list-text-wrap">
                <Box className="text-box">
                  <Typography component="span" className="text-left">
                    Wager
                  </Typography>
                  <Typography component="span" className="text-right">
                    {Number(transaction?.stake).toFixed(9)}
                    <Box className="currency-name-box">{transaction?.currency}</Box>
                  </Typography>
                </Box>

                {/* <Box className="text-box">
                  <Typography component="span" className="text-left">
                    Cashout
                  </Typography>
                  <Typography component="span" className="text-right">
                    {Number(
                      transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                    ).toFixed(9)}
                    <Box className="currency-name-box">{transaction.currency}</Box>
                  </Typography>
                </Box> */}

                {transaction?.settlementStatus === 'in_game' && (
                  <Box className="text-box">
                    <Typography component="span" className="text-left">
                      {transaction?.settlementStatus === 'won' ? 'Win' : 'Possible Win'}
                    </Typography>
                    <Typography component="span" className="text-right">
                      {Number(transaction?.possibleWinAmount).toFixed(9) || '-'}
                      <Box className="currency-name-box">{transaction.currency}</Box>
                    </Typography>
                  </Box>
                )}

                {transaction?.settlementStatus === 'won' && (
                  <Box className="text-box">
                    <Typography component="span" className="text-left">
                      Win
                    </Typography>
                    <Typography component="span" className="text-right">
                      {Number(transaction?.creditAmount || 0).toFixed(9) || '-'}
                      <Box className="currency-name-box">{transaction.currency}</Box>
                    </Typography>
                  </Box>
                )}

                {['half_lost', 'half_won'].includes(transaction?.settlementStatus) && (
                  <Box className="text-box">
                    <Typography component="span" className="text-left">
                      {transaction?.settlementStatus === 'half_lost' ? 'Refund' : 'Win'}
                    </Typography>
                    <Typography component="span" className="text-right">
                      {Number(transaction?.creditAmount || 0).toFixed(9) || '-'}
                      <Box className="currency-name-box">{transaction.currency}</Box>
                    </Typography>
                  </Box>
                )}
              </Box>

              {transaction?.settlementStatus === 'in_game' && (
                <CustomButton
                  buttonType="secondary"
                  fullWidth
                  onClick={() =>
                    handleCashout(
                      transaction?.betslipId,
                      Number(
                        transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                      ).toFixed(9)
                    )
                  }
                >
                  {/* {`${(transaction?.betslipId === slipId && confirmCashout)} ? Confirm cashout` :
                    Number(
                      transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                    ).toFixed(9)}{' '}
                  &nbsp;
                  {transaction.currency} */}
                  {/* {transaction?.betslipId === slipId && confirmCashout ? (
                    <>
                      Confirm cashout:{' '}
                      {Number(
                        transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                      ).toFixed(9)}{' '}
                      {transaction.currency}

                    </>
                  ) : (
                    <>
                      {transaction?.betslipId === slipId && cashoutLoading ? (
                        <CircularProgress size={16} />
                      ) : (
                        <>
                          {Number(
                            transaction?.cashoutAmount ??
                            calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                          ).toFixed(9)}{' '}
                          {transaction.currency}
                        </>
                      )}
                    </>
                  )} */}
                  {transaction?.betslipId === slipId && confirmCashout ? (
                    `Confirm cashout: ${Number(
                      transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                    ).toFixed(9)} ${transaction.currency}`
                  ) : transaction?.betslipId === slipId && cashoutLoading ? (
                    <CircularProgress size={16} />
                  ) : (
                    `${Number(
                      transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                    ).toFixed(9)} ${transaction.currency}`
                  )}
                </CustomButton>
              )}
            </Box>
          </Card>
        ))
      )}
      <Box ref={observerTarget}>{loadMoreLoading ? <Box>Loading More...</Box> : null}</Box>
    </OpenBetsCardWrapper>
  );
};

export default OpenBets;
