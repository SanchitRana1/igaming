import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  cashoutStart,
  getCashoutStart,
  startPoll,
  // getCashoutStart
} from '../../../redux-saga/sportsbook/myBets/myBets.redux';
import CustomModalDialog from '../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import BetsModalDialog from './components/BetsModalDialog';
import DataNotFound from '../../../components/Common_UI/DataNotFound/DataNotFound';
import CustomMenuDropdown from '../../../components/Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import MyBetsCard from './components/MyBetsCard';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';

// const capitalizeFirstLetter = (str) => (str ? str[0].toUpperCase() + str.slice(1) : '');

const TransactionRow = ({
  // type, date, setDate
  activeFilter,
  setActiveFilter,
  filterOption,
}) => {
  const theme = useTheme();
  const { loading, openBets: transactions, cashoutLoading } = useSelector((state) => state.sportsbook.myBets);
  // const { date, setDate } = useTransactions();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [slipId, setSlipId] = useState('');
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
  useEffect(() => {
    if (!transactions?.length) return;

    transactions.forEach((transaction) => {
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
  }, [transactions, dispatch]);

  useEffect(() => {}, [transactions, loading]);
  const [open, setOpen] = useState(false);
  const [openTransaction, setOpenTransaction] = useState(null);
  const handleOpen = (transaction) => {
    setOpen(true);
    setOpenTransaction(transaction);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleMenuClick = (item) => {
    setActiveFilter(item);
  };
  return (
    <>
      {/* <AccountContentCard title={`${t(type)}`}>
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
        </LocalizationProvider> */}
      <Box className="bets-type-dropdown-box">
        <CustomMenuDropdown
          buttonType="tertiary"
          buttonContent={activeFilter?.title}
          menuItems={filterOption}
          selectedItem={activeFilter}
          setSelectedItem={setActiveFilter}
          onMenuItemClick={handleMenuClick}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          disabled={loading}
        />
      </Box>
      {loading ? (
        <Box className="loading-box" sx={{ display: 'flex', justifyContent: 'center' }}>
          <ThreeDotLoader />
        </Box>
      ) : transactions.length > 0 ? (
        <Box className="my-bets-grid-box">
          {transactions.map((transaction) => (
            <Grid item md={6} xs={12} us={12}>
              <MyBetsCard
                openCashoutModal={handleOpen}
                transaction={transaction}
                handleCashout={handleCashout}
                cashoutLoading={cashoutLoading}
                slipId={slipId}
                confirmCashoutSlipId={confirmCashoutSlipId}
              />
            </Grid>
          ))}
        </Box>
      ) : (
        <DataNotFound label={t('noBetsAvailable')} sx={{ borderRadius: theme.spacing(0.5) }} />
      )}
      {/* </AccountContentCard > */}

      <CustomModalDialog
        fullWidth
        maxWidth="sm"
        open={open}
        onClose={handleClose}
        dialogTitleContent={
          <Typography variant="h1" className="dialog-title-text">
            {t('betsV')}
          </Typography>
        }
      >
        <BetsModalDialog transaction={openTransaction} />
      </CustomModalDialog>
    </>
  );
};

export default TransactionRow;
