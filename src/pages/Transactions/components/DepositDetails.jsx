import React from 'react';
import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import transactionsPageTabsTextContent from '../constant';

const DepositDetails = () => {
  const { t } = useTranslation();
  const depositTransactions = transactionsPageTabsTextContent.transactionsTableContent.depositContent;

  return (
    <AccountContentCard title={t('Deposit')}>
      <List className="transactions-list">
        {depositTransactions.map((transaction) => (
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

export default DepositDetails;
