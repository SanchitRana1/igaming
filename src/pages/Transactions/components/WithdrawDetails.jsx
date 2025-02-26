import React from 'react';
import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import transactionsPageTabsTextContent from '../constant';

const WithdrawalDetails = () => {
  const { t } = useTranslation();
  const withdrawTransactions = transactionsPageTabsTextContent.transactionsTableContent.withdrawContent;

  return (
    <AccountContentCard title={t('Withdraw')}>
      <List className="transactions-list">
        {withdrawTransactions.map((transaction) => (
          <ListItem key={transaction}>
            <ListItemIcon>{transaction.transactionIcon}</ListItemIcon>
            <ListItemText primary={transaction.transactionStatusText} secondary={transaction.DateTimeText} />
            <ListItemText
              primary={
                <>
                  {transaction.transactionAmountText} <img src={transaction.transactionCurrencyIcon} alt="Coin" />
                </>
              }
              secondary={transaction.transactionIdText}
            />
          </ListItem>
        ))}
      </List>
    </AccountContentCard>
  );
};

export default WithdrawalDetails;
