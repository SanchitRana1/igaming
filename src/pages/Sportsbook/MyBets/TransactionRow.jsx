import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Grid, List, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import UploadIcon from '@assets/icons/Upload';
import OutcomePrice from '../shared/OutcomePrice';
import {
  cashoutStart,
  // getCashoutStart
} from '../../../redux-saga/sportsbook/myBets/myBets.redux';
import CashoutBtn from './CashoutBtn';
import { BET_FILTER, BET_STATUS, DATE_FORMAT } from '../../../utils/constants';
import { checkIs2Column, getOddName } from '../../../helpers/sportsBookHelper';
import CustomAccordion from '../../../components/Common_UI/CustomAccordion/CustomAccordion';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
// import useTransactions from './hooks/useTransactions';
import BetsCard from './components/BetsCard';
import CustomModalDialog from '../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import BetsModalDialog from './components/BetsModalDialog';
import DataNotFound from '../../../components/Common_UI/DataNotFound/DataNotFound';

const capitalizeFirstLetter = (str) => (str ? str[0].toUpperCase() + str.slice(1) : '');

const TransactionRow = ({ type, date, setDate }) => {
  const { loading, transactions, cashoutLoading } = useSelector((state) => state.sportsbook.myBets);
  // const { date, setDate } = useTransactions();
  const { i18n, t } = useTranslation();
  const dispatch = useDispatch();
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

  useEffect(() => {}, [transactions, loading]);

  const [expandedPanels, setExpandedPanels] = useState(
    // transactions.map((_, index) => `panel_Transactions_${index}`)
    []
  );

  const handleChange = (panelId) => {
    setExpandedPanels((prev) => (prev.includes(panelId) ? prev.filter((id) => id !== panelId) : [...prev, panelId]));
  };

  const [open, setOpen] = useState(false);
  const [openTransaction, setOpenTransaction] = useState(null);
  const handleOpen = (transaction) => {
    setOpen(true);
    setOpenTransaction(transaction);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <AccountContentCard title={`${t(type)}`}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Grid container spacing={{ sm: 1, us: 0.5 }} sx={{ mb: 1.5 }}>
            <Grid item md={3} xs={6} us={6}>
              <CustomTextField
                inputType="dateField"
                id="start-date"
                inputLabel={t('startDate')}
                value={dayjs(date.fromDate)}
                maxDate={dayjs(date.toDate)}
                onChange={(newDate) => setDate((prev) => ({ ...prev, fromDate: new Date(newDate) }))}
                disableFuture
              />
            </Grid>

            <Grid item md={3} xs={6} us={6}>
              <CustomTextField
                inputType="dateField"
                id="end-date"
                inputLabel={t('endDate')}
                value={dayjs(date.toDate)}
                minDate={dayjs(date.fromDate)}
                onChange={(newDate) => setDate((prev) => ({ ...prev, toDate: new Date(newDate) }))}
                disableFuture
              />
            </Grid>
          </Grid>
        </LocalizationProvider>
        {loading ? (
          <Box className="loading-box" sx={{ display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </Box>
        ) : transactions.length > 0 ? (
          <>
            <Grid container spacing={{ sm: 1, us: 0.5 }}>
              {transactions.map((transaction) => (
                <Grid item md={6} xs={12} us={12}>
                  <BetsCard
                    openCashoutModal={handleOpen}
                    transaction={transaction}
                    handleCashout={handleCashout}
                    cashoutLoading={cashoutLoading}
                    slipId={slipId}
                    confirmCashout={confirmCashout}
                  />
                </Grid>
              ))}
            </Grid>

            <List className="transactions-list" sx={{ display: 'none' }}>
              {transactions.map((transaction, index) => {
                const panelId = `panel_Transactions_${index}`;
                return (
                  <CustomAccordion
                    key={`${transaction.betslipId}_${transaction.createdAt}`}
                    panelId={panelId}
                    expanded={expandedPanels.includes(panelId)}
                    onChange={() => handleChange(panelId)}
                    titleText={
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
                    }
                    accordionContent={
                      <Box className="bets-section">
                        {transaction?.Bets?.map((bet) => {
                          const { is2Column } = checkIs2Column(bet?.market?.specifier);
                          const oddName = getOddName(
                            null,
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
                    }
                  />
                );
              })}
            </List>
          </>
        ) : (
          <DataNotFound label={t('No Bets Available')} />
        )}
      </AccountContentCard>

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

export default TransactionRow;
