import React from 'react';
import { List, ListItem, ListItemIcon, ListItemText, CircularProgress, Box, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import UploadIcon from '@assets/icons/Upload';
import CopyToClipboard from '../../../components/UI-kit/CustomCopy';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import useTransactions from '../hooks/useTransactions';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';

dayjs.extend(localizedFormat);
dayjs.extend(utc);
dayjs.extend(timezone);

const imgPath = 'assets/images/stock-images/';
const capitalizeFirstLetter = (str) => (str ? str[0].toUpperCase() + str.slice(1) : '');

const DepositDetails = ({ loading, type, activeTab, setActiveTab }) => {
  const {
    transactions,
    renderTransactionTypeList,
    date,
    transactionType,
    setTransactionType,
    setDate,
    handleFilterClear,
    isClearDisabled,
  } = useTransactions(activeTab, setActiveTab);
  const { t } = useTranslation();

  return (
    <AccountContentCard title={t(type.label)}>
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={150}>
          <CircularProgress />
        </Box>
      ) : transactions.length > 0 ? (
        <>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Grid container spacing={{ sm: 1, us: 0.5 }} sx={{ mb: 1.5 }}>
              <Grid item md={3} xs={4} us={6}>
                <CustomTextField
                  inputType="dateField"
                  id="start-date"
                  inputLabel={t('startDate')}
                  value={dayjs(date.startDate)}
                  maxDate={dayjs(date.endDate)}
                  onChange={(newDate) => setDate((prev) => ({ ...prev, startDate: new Date(newDate) }))}
                  disableFuture
                />
              </Grid>

              <Grid item md={3} xs={4} us={6}>
                <CustomTextField
                  inputType="dateField"
                  id="end-date"
                  inputLabel={t('endDate')}
                  value={dayjs(date.endDate)}
                  minDate={dayjs(date.startDate)}
                  onChange={(newDate) => setDate((prev) => ({ ...prev, endDate: new Date(newDate) }))}
                  disableFuture
                />
              </Grid>

              <Grid item md={3} xs={4} us={6}>
                <CustomTextField
                  inputType="selectField"
                  inputLabel={t('transactionType')}
                  name="transactionType"
                  value={transactionType}
                  onChange={(e) => {
                    setTransactionType(e.target.value);
                  }}
                  options={renderTransactionTypeList}
                />
              </Grid>

              <Grid item md={3} xs={4} us={6} alignContent="end">
                <CustomButton buttonType="outlineButton" onClick={handleFilterClear} disabled={isClearDisabled} label>
                  clear
                </CustomButton>
              </Grid>
            </Grid>
          </LocalizationProvider>

          <List className="transactions-list">
            {transactions.map((transaction) => {
              const formattedDate = transaction.createdAt
                ? dayjs.utc(transaction.createdAt).local().format('YYYY-MM-DD hh:mm A')
                : t('Invalid Date');

              return (
                <ListItem key={transaction.id}>
                  <ListItemIcon>
                    <UploadIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={capitalizeFirstLetter(
                      type.value === 'casino' ? transaction?.gameName?.en : transaction?.status
                    )}
                    secondary={formattedDate}
                  />
                  {type.value === 'casino' && (
                    <ListItemText
                      primary={
                        <Typography
                          color={
                            ['win', 'Credit', 'Rollback'].includes(transaction?.actionType)
                              ? 'success.main'
                              : 'error.main'
                          }
                          fontWeight={300}
                        >
                          {capitalizeFirstLetter(transaction?.actionType)}
                        </Typography>
                      }
                      secondary={transaction?.moreDetails?.type}
                    />
                  )}
                  <ListItemText
                    primary={
                      <>
                        <Typography color={['bet', 'Debit'].includes(transaction?.actionType) ? 'error.main' : ''}>
                          {Number(transaction?.amount)?.toFixed(5)}
                        </Typography>
                        <img
                          src={
                            transaction?.currencySymbol ? transaction.currencySymbol : `${imgPath}dollar-yellow.webp`
                          }
                          alt="Coin"
                        />
                      </>
                    }
                    secondary={
                      <>
                        <Typography color="text.secondary">{transaction?.transactionId}</Typography>
                        <CopyToClipboard data={transaction?.transactionId} />
                      </>
                    }
                  />
                </ListItem>
              );
            })}
          </List>
        </>
      ) : (
        <Typography align="center" sx={{ py: 2, color: 'gray' }}>
          {t('No transactions available')}
        </Typography>
      )}
    </AccountContentCard>
  );
};

export default DepositDetails;
