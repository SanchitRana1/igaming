import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, CardContent, Typography, SvgIcon } from '@mui/material';
// import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import CopiedIcon from '@stock-images/copiedicon.png';
import {
  getCashoutStart,
  // getCashoutStart,
  getMyBetsStart,
} from '../../../../redux-saga/sportsbook/myBets/myBets.redux';
import { BET_STATUS, BET_SETTLEMENT_STATUS } from '../../../../utils/constants';
import { compareInString } from '../../../../helpers/helper';
import { checkIs2Column, getOddName } from '../../../../helpers/sportsBookHelper';
import OutcomePrice from '../../../../pages/Sportsbook/shared/OutcomePrice';
import OpenBetsLoader from './OpenBetLoader';
import {
  OpenBetsWrapper,
  BetCard,
  BetHeader,
  BetInfo,
  BetStatus,
  BetDetailsContainer,
  BetTeams,
  BetOdds,
  BetWager,
  LoadMoreContainer,
  LoadMoreText,
} from './StyleOpen';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
// import CopyToClipboard from '../../../UI-kit/CustomCopy';

const OpenBets = () => {
  const dispatch = useDispatch();
  const { openBetsLoading, openBets, openBetsCount, error, loadMoreLoading } = useSelector(
    (state) => state.sportsbook.myBets
  );
  // const { t } = useTranslation();
  const page = useRef(0);
  const observerTarget = useRef(null);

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
    <OpenBetsWrapper>
      {openBetsLoading ? (
        <OpenBetsLoader />
      ) : (
        openBets.map((transaction) => (
          <BetCard key={`${transaction?.betslipId}${transaction?.createdAt}`}>
            <CardContent>
              <BetHeader>
                <BetInfo>
                  <Typography variant="body2" className="bet-type">
                    {compareInString(transaction?.betType, '1') ? 'Single' : 'Combo'}
                  </Typography>
                  <Typography variant="body2" className="bet-time">
                    {dayjs(transaction.createdAt).format('MMMM DD, YYYY HH:mm')}
                  </Typography>
                </BetInfo>
                <BetStatus variant="subtitle1" className="status">
                  {BET_STATUS?.[transaction?.settlementStatus] || ''}
                </BetStatus>
              </BetHeader>

              <BetDetailsContainer>
                {transaction?.Bets?.map((bet) => {
                  const { is2Column } = checkIs2Column(bet?.market?.specifier);
                  const oddName = getOddName(
                    bet?.outcome?.marketOutcome?.outcomeName.en,
                    bet?.outcome?.specialBetValue,
                    is2Column
                  );
                  return (
                    <Box className="game-container-head" key={`${bet.betId} ${bet?.awayTeamId} ${bet.outcomeId}`}>
                      <Box className="game-container">
                        <BetTeams>{`${bet?.homeTeam?.teamName?.en || ''} - ${bet?.awayTeam?.teamName?.en || ''}`}</BetTeams>
                        <Typography className="odd-name">{oddName}</Typography>
                        <BetOdds>
                          <OutcomePrice oddValue={bet?.price} />
                        </BetOdds>

                        {/* <BetIdWrapper>
                          <Typography variant="body2" component="span">{`ID - ${bet?.betslipId}`}</Typography>
                          <CopyToClipboard data={bet?.betslipId} className="copy-icon" />
                        </BetIdWrapper> */}

                        {compareInString(bet?.settlementStatus, '1') ? (
                          <SvgIcon component="div" className="icon-box">
                            {/* Uncomment Check Icon */}
                            <img src={CopiedIcon} alt="Copied" />
                          </SvgIcon>
                        ) : null}
                        {compareInString(bet?.settlementStatus, '0') ? (
                          <SvgIcon component="div" className="icon-box">
                            {/* Uncomment Close Icon */}
                            CloseXIcon
                          </SvgIcon>
                        ) : null}
                      </Box>
                      <Typography variant="h6" className="status-text open-status">
                        {BET_SETTLEMENT_STATUS[`${bet?.settlementStatus}`]}
                      </Typography>
                    </Box>
                  );
                })}
              </BetDetailsContainer>

              <BetWager>
                <Typography>Wager</Typography>
                <Typography>{`${Number(transaction?.stake).toFixed(9) || ''} ${transaction.currency}`}</Typography>
              </BetWager>

              {transaction?.cashoutAmount && (
                <Typography className="cashout-amount">
                  Cashout
                  {`${Number(transaction?.cashoutAmount).toFixed(9) || ''} ${transaction.currency}`}
                </Typography>
              )}

              {transaction?.settlementStatus === 'in_game' && (
                <BetWager>
                  <Typography>{transaction?.settlementStatus === 'won' ? 'Win' : 'Possible Win'}</Typography>
                  <Typography>{`${Number(transaction?.possibleWinAmount).toFixed(9) || '-'} ${transaction.currency}`}</Typography>
                </BetWager>
              )}

              {transaction?.settlementStatus === 'won' && (
                <Typography className="win-amount">
                  Win
                  {`${Number(transaction?.creditAmount || 0).toFixed(9) || '-'} ${transaction.currency}`}
                </Typography>
              )}

              {['half_lost', 'half_won'].includes(transaction?.settlementStatus) && (
                <Typography className="partial-settlement">
                  {transaction?.settlementStatus === 'half_lost' ? 'Refund' : 'Win'}
                  {`${Number(transaction?.creditAmount || 0).toFixed(9) || '-'} ${transaction.currency}`}
                </Typography>
              )}

              <Box className="cashout-button-container">
                <CustomButton buttonType="primary" onClick={() => handleCashout(transaction?.betslipId)}>
                  Cashout
                </CustomButton>
              </Box>
            </CardContent>
          </BetCard>
        ))
      )}

      <LoadMoreContainer ref={observerTarget}>
        {loadMoreLoading ? <LoadMoreText>Loading More...</LoadMoreText> : null}
      </LoadMoreContainer>
    </OpenBetsWrapper>
  );
};

export default OpenBets;
