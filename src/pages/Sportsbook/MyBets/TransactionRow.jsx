import {
  Box,
  CircularProgress,
  List,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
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
import TransactionWrapper from './style'; // Styled component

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

  useEffect(() => {}, [transactions, loading]);

  return (
    <AccountContentCard title={t(type)}>
      <TransactionWrapper>
        {loading ? (
          <Box className="loading-box">
            <CircularProgress />
          </Box>
        ) : transactions.length > 0 ? (
          <List className="transactions-list">
            {transactions.map((transaction) => (
              <Accordion key={`${transaction.betslipId}_${transaction.createdAt}`} className="transaction-accordion">
                <AccordionSummary expandIcon={<ExpandMoreIcon />} className="accordion-summary">
                  <Box className="transaction-summary">
                    <Box className="summary-left">
                      <UploadIcon />
                      <Box>
                        <Typography className="status-text">
                          {capitalizeFirstLetter(transaction?.betslipStatus || '')}
                        </Typography>
                        <Typography className="time-text">
                          {dayjs(transaction.createdAt).format(`${DATE_FORMAT} HH:mm:ss`)}
                        </Typography>
                      </Box>
                    </Box>

                    <Box className="summary-center">
                      <Typography>{transaction?.stake || ''}</Typography>
                      {transaction?.currencySymbol && <img src={transaction.currencySymbol} alt="Coin" />}
                    </Box>

                    <Box className="summary-center">
                      <Typography>{Number(transaction?.possibleWinAmount).toFixed(2) || '-'}</Typography>
                      {transaction?.currencySymbol && <img src={transaction.currencySymbol} alt="Coin" />}
                    </Box>

                    <Box className="summary-right">
                      <Typography>{transaction?.status || ''}</Typography>
                      <Typography className="settlement-status">
                        {BET_STATUS?.[transaction?.settlementStatus] || ''}
                      </Typography>
                      {transaction.settlementStatus === BET_FILTER.IN_GAME && (
                        <CashoutBtn
                          handleCashout={() => handleCashout(transaction?.betslipId)}
                          betslipId={transaction?.betslipId}
                          t={t}
                        />
                      )}
                    </Box>
                  </Box>
                </AccordionSummary>

                <AccordionDetails className="accordion-details">
                  <Divider />
                  <Box className="bets-section">
                    {transaction?.Bets?.map((bet) => {
                      const { is2Column } = checkIs2Column(bet?.market?.specifier);
                      const oddName = getOddName(
                        bet?.outcome?.marketOutcome?.outcomeName?.[i18n.language],
                        bet?.outcome?.specialBetValue,
                        is2Column
                      );

                      return (
                        <Box key={bet?.betId} className="bet-card">
                          <Box className="bet-top">
                            <Box className="bet-icon">BasketballIcon</Box>
                            <Typography>{bet?.sport?.sportName?.[i18n.language] || ''}</Typography>
                          </Box>

                          <Box className="bet-content">
                            <Typography variant="subtitle2">
                              ({oddName || '-'}) <OutcomePrice oddValue={bet?.outcome?.odd} />
                            </Typography>
                            <Typography className="meta">ID - {bet?.betId}</Typography>
                            <Typography className="meta">
                              {bet?.tournament?.tournamentName?.[i18n.language] || ''}
                            </Typography>
                            <Typography className="meta">
                              {`${bet?.awayTeam?.teamName?.[i18n.language] || ''} @ ${bet?.homeTeam?.teamName?.[i18n.language] || ''}`}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </List>
        ) : (
          <Typography align="center" className="no-bets-text">
            {t('No Bets available')}
          </Typography>
        )}
      </TransactionWrapper>
    </AccountContentCard>
  );
};

export default TransactionRow;
