import { Box, CircularProgress, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import React, { useEffect } from 'react';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import UploadIcon from '@assets/icons/Upload';
import OutcomePrice from '../shared/OutcomePrice';
import { getCashoutStart } from '../../../redux-saga/sportsbook/myBets/myBets.redux';
import CashoutBtn from './CashoutBtn';
import { BET_FILTER, BET_STATUS, DATE_FORMAT } from '../../../utils/constants';
import { checkIs2Column, getOddName } from '../../../helpers/sportsBookHelper';

const capitalizeFirstLetter = (str) => (str ? str[0].toUpperCase() + str.slice(1) : '');

const TransactionRow = ({ type }) => {
  const { loading, transactions } = useSelector((state) => state.sportsbook.myBets);
  const { i18n, t } = useTranslation();
  const dispatch = useDispatch();

  const handleCashout = (betslipId) => {
    if (betslipId) {
      dispatch(getCashoutStart({ betslipId }));
    }
  };

  useEffect(() => {
    // headRef.current.scrollIntoView({
    //   behavior: 'smooth',
    //   block: 'end',
    //   inline: 'nearest',
    // });
  }, [transactions, loading]);

  return (
    <AccountContentCard title={t(type)}>
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={150}>
          <CircularProgress />
        </Box>
      ) : transactions.length > 0 ? (
        <List className="transactions-list">
          {transactions?.map((transaction) => (
            <ListItem key={`${transaction.betslipId} ${transaction?.createdAt}`}>
              <ListItemIcon>
                <UploadIcon />
              </ListItemIcon>

              <ListItemText
                primary={capitalizeFirstLetter(transaction?.betslipStatus || '')}
                secondary={dayjs(transaction.createdAt).format(`${DATE_FORMAT} HH:mm:ss`)}
              />

              <ListItemText
                primary={
                  <Box className="text-wrap">
                    {transaction?.Bets?.map((bet) => {
                      const { is2Column } = checkIs2Column(bet?.market?.specifier);
                      const oddName = getOddName(
                        bet?.outcome?.marketOutcome?.outcomeName[i18n.language],
                        bet?.outcome?.specialBetValue,
                        is2Column
                      );
                      return (
                        <Box display="flex" alignItems="center" gap={1}>
                          <Box className="sport-cell">
                            <Box className="img-box">BasketballIcon</Box>
                            <Typography textAlign="left">{bet?.sport?.sportName?.[i18n.language] || ''}</Typography>
                          </Box>
                          <Box className="text-box" key={bet?.betId}>
                            <Typography textAlign="left" variant="h6">
                              ({oddName || '-'}) <OutcomePrice oddValue={bet?.outcome?.odd} />
                            </Typography>
                            <Typography textAlign="left" className="text-grey small-text">
                              ID - {bet?.betId}
                            </Typography>
                            <Typography textAlign="left" className="text-grey small-text">
                              {bet?.tournament?.tournamentName?.[i18n.language] || ''}
                            </Typography>
                            <Typography textAlign="left" className="text-grey small-text">
                              {`${bet?.awayTeam?.teamName?.[i18n.language] || ''} @ ${bet?.homeTeam?.teamName?.[i18n.language] || ''}`}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                }
              />
              <ListItemText
                primary={<Typography textAlign="center">{transaction.currency}</Typography>}
                secondary={
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography textAlign="right">{transaction?.stake || ''}</Typography>
                    <img src={transaction?.currencySymbol ? transaction.currencySymbol : ''} alt="Coin" />
                  </Box>
                }
              />

              <ListItemText
                primary={
                  <Typography textAlign="right">{Number(transaction?.possibleWinAmount).toFixed(2) || '-'}</Typography>
                }
                secondary={
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography textAlign="right">{transaction?.possibleWinAmount || ''}</Typography>
                    <img src={transaction?.currencySymbol ? transaction.currencySymbol : ''} alt="Coin" />
                  </Box>
                }
              />
              <ListItemText
                primary={<Typography textAlign="right">{transaction?.status || ''}</Typography>}
                secondary={
                  <Box className="result-cell">
                    <Typography textAlign="right">{BET_STATUS?.[transaction?.settlementStatus] || ''}</Typography>
                    {transaction.settlementStatus === BET_FILTER.IN_GAME ? (
                      <CashoutBtn handleCashout={handleCashout} betslipId={transaction?.betslipId} t={t} />
                    ) : null}
                  </Box>
                }
              />
            </ListItem>
          ))}
        </List>
      ) : (
        <Typography align="center" sx={{ py: 2, color: 'gray' }}>
          {t('No Bets available')}
        </Typography>
      )}
    </AccountContentCard>
  );
};

export default TransactionRow;
