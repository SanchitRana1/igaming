import React from 'react';
import { List, ListItem, ListItemIcon, ListItemText, CircularProgress, Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import UploadIcon from '@assets/icons/Upload';
import CopyToClipboard from '../../../components/UI-kit/CustomCopy';

dayjs.extend(localizedFormat);
dayjs.extend(utc);
dayjs.extend(timezone);

const imgPath = 'assets/images/stock-images/';
const capitalizeFirstLetter = (str) => (str ? str[0].toUpperCase() + str.slice(1) : '');

const DepositDetails = ({ transactions = [], loading, type }) => {
  const { t } = useTranslation();
  return (
    <AccountContentCard title={t(type.label)}>
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={150}>
          <CircularProgress />
        </Box>
      ) : transactions.length > 0 ? (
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
                        src={transaction?.currencySymbol ? transaction.currencySymbol : `${imgPath}dollar-yellow.webp`}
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
      ) : (
        <Typography align="center" sx={{ py: 2, color: 'gray' }}>
          {t('No transactions available')}
        </Typography>
      )}
    </AccountContentCard>
  );
};

export default DepositDetails;
