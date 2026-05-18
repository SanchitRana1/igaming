import React from 'react';
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Box,
  Typography,
  Grid,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import UploadIcon from '@assets/icons/Upload';
import CustomCopyButton from '../../../components/UI-kit/CustomCopyButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import DataNotFound from '../../../components/Common_UI/DataNotFound/DataNotFound';
import { TransactionWrapper } from '../../style';
import { BET_STANDARD_SETTLEMENT_CODES } from '../constant/index';

dayjs.extend(localizedFormat);
dayjs.extend(utc);
dayjs.extend(timezone);

const imgPath = 'assets/images/stock-images/';
const capitalizeFirstLetter = (str) => (str ? str[0].toUpperCase() + str.slice(1) : '');

const DepositDetails = ({
  transactions,
  loading,
  type,
  renderTransactionTypeList,
  date,
  transactionType,
  setTransactionType,
  setDate,
  handleFilterClear,
  isClearDisabled,
}) => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const getLocalizedValue = (value, language) => {
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      return value[language] || value.en || value;
    }
    return value;
  };

  const getTitleByType = (bonusType) => {
    switch (bonusType?.toLowerCase()) {
      case 'instant':
        return t('instantRakeback');
      case 'daily':
        return t('dailyBonus');
      case 'weekly':
        return t('weeklyBonus');
      case 'monthly':
        return t('monthlyBonus');
      case 'daily_calendar_bonus':
        return t('dailyCalendarBonus');
      case 'level_up':
        return t('levelUpBonus');
      case 'tier_up':
        return t('tierUpBonus');
      case 'vip_transfer':
        return t('VipTransferBonus');
      default:
        return t('dailyBonus');
    }
  };
  return (
    <AccountContentCard title={t(type.label)}>
      {type.value !== 'bonuswagering' && (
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
              <CustomButton buttonType="quaternary" fullWidth onClick={handleFilterClear} disabled={isClearDisabled}>
                Clear Filter
              </CustomButton>
            </Grid>
          </Grid>
        </LocalizationProvider>
      )}

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={150}>
          <CircularProgress />
        </Box>
      ) : transactions.length > 0 ? (
        <TransactionWrapper>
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
                      type.value === 'casino'
                        ? transaction?.gameName?.en
                        : type.value === 'bonuswagering'
                          ? getLocalizedValue(transaction?.status, i18n.language)
                          : BET_STANDARD_SETTLEMENT_CODES[transaction?.status] ||
                            getLocalizedValue(transaction?.status, i18n.language)
                    )}
                    secondary={
                      <>
                        {type.value === 'casino' && (
                          <Box className="status-badge-box">
                            <Box
                              className={`status-badge ${['win', 'Credit', 'Rollback'].includes(transaction?.actionType) ? 'success-badge' : 'error-badge'}`}
                            >
                              {capitalizeFirstLetter(transaction?.actionType)}
                            </Box>

                            <Divider orientation="vertical" />
                          </Box>
                        )}
                        {type.value === 23 && (
                          <Box className="status-badge-box">
                            <Box className="status-badge success-badge">{getTitleByType(transaction?.bonusType)}</Box>

                            <Divider orientation="vertical" />
                          </Box>
                        )}
                        {type.value === 'bonuswagering' ? (
                          <Box className="status-badge-box">
                            <Box className="status-badge success-badge">
                              {capitalizeFirstLetter(transaction?.bonusType)}
                            </Box>

                            <Divider orientation="vertical" />
                            {formattedDate}
                          </Box>
                        ) : (
                          formattedDate
                        )}
                      </>
                    }
                  />

                  {/* for tips */}
                  {(transaction?.type === '7' || transaction?.type === 'TIP') && transaction?.comments && (
                    <ListItemText
                      primary={
                        <Box display="flex" flexDirection="column" textAlign="center" className="status-badge-box">
                          <Box className={`status-badge ${type?.value === 3 ? 'success-badge' : 'error-badge'}`}>
                            {capitalizeFirstLetter(transaction?.comments)}
                          </Box>
                          <Box variant="body2" color="text.secondary">
                            {transaction?.metaData?.username}
                          </Box>
                        </Box>
                      }
                    />
                  )}

                  {type.value === 'bonuswagering' ? (
                    <>
                      <ListItemText primary={t('amountToWager')} secondary={transaction?.amountToWager || '-'} />
                      <ListItemText primary={t('wageredAmount')} secondary={transaction?.wageredAmount || '-'} />
                      <ListItemText primary={t('winAmount')} secondary={transaction?.winAmount || '-'} />
                    </>
                  ) : (
                    <ListItemText
                      primary={
                        <>
                          {/* for tips */}
                          {transaction?.type === '7' ? (
                            <Typography color={type?.value === 3 ? 'success.light' : 'error.main'}>
                              {Number(transaction?.amount)?.toFixed(8)}
                            </Typography>
                          ) : (
                            <Typography color={['bet', 'Debit'].includes(transaction?.actionType) ? 'error.main' : ''}>
                              {['FIAT_WITHDRAW', 'FIAT_DEPOSIT'].includes(transaction?.type) &&
                              transaction?.fiatEquivalent
                                ? Number(transaction?.fiatEquivalent)?.toFixed(isMobile ? 6 : 8)
                                : transaction?.type === 'sportsBook'
                                  ? transaction?.actualCurrencyAmount
                                    ? Number(transaction?.actualCurrencyAmount)?.toFixed(isMobile ? 6 : 8)
                                    : ''
                                  : transaction?.amount
                                    ? Number(transaction?.amount)?.toFixed(isMobile ? 6 : 8)
                                    : ''}
                            </Typography>
                          )}
                          {transaction?.primaryCurrencyCode === 'USD' ? (
                            <img
                              src={
                                transaction?.currencySymbol
                                  ? transaction?.currencySymbol
                                  : `${imgPath}dollar-yellow.svg`
                              }
                              alt="Coin"
                            />
                          ) : (
                            <img
                              src={transaction?.currencySymbol ? transaction?.currencySymbol : `${imgPath}usdt.svg`}
                              alt="Coin"
                            />
                          )}
                        </>
                      }
                      secondary={
                        <>
                          <Typography>{transaction?.transactionId}</Typography>
                          {transaction?.transactionId ? <CustomCopyButton data={transaction?.transactionId} /> : null}
                        </>
                      }
                    />
                  )}
                </ListItem>
              );
            })}
          </List>
        </TransactionWrapper>
      ) : (
        <DataNotFound label={t('No Transactions Available')} />
      )}
    </AccountContentCard>
  );
};

export default DepositDetails;
