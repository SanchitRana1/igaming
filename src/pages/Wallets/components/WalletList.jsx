import React, { useState } from 'react';
import { Typography, Switch, Stack, List, ListItem, ListItemIcon, ListItemText, Avatar, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import useWallets from '../hooks/useWallets';
import WalletListWrapper from '../style';
import CustomSearchField from '../../../components/Common_UI/CustomSearchField';

const WalletList = ({ handleChange }) => {
  const { userWallets } = useWallets();
  const { t } = useTranslation();
  const [hideZero, setHideZero] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const filteredWallets = userWallets?.filter((wallet) => {
    const total = Number(wallet?.totalAmount || 0);
    if (hideZero && total === 0) return false;
    if (searchVal && !wallet?.Currency?.code?.toLowerCase().includes(searchVal.toLowerCase())) return false;
    return true;
  });

  const cashWallets = filteredWallets?.filter((w) => w?.Currency?.type === 'fiat');
  const cryptoWallets = filteredWallets?.filter((w) => w?.Currency?.type === 'crypto');

  const renderWalletList = (wallets, sectionTitle, isFiat = false) => (
    <div className="wallet-section">
      <Typography variant="subtitle2" className="wallet-section-title">
        {sectionTitle}
      </Typography>
      <List>
        {wallets.map((wallet) => {
          const code = wallet?.Currency?.code;
          const amount = Number(wallet?.totalAmount || 0);
          const iconSrc = isFiat ? `/assets/flags/${code?.toLowerCase()}.svg` : wallet?.Currency?.symbol;

          return (
            <ListItem key={wallet.id}>
              <ListItemIcon>
                <Avatar src={iconSrc} alt={code}>
                  {code?.[0]}
                </Avatar>
              </ListItemIcon>

              <ListItemText primary={<Typography fontWeight={500}>{code}</Typography>} />

              <ListItemText
                className="wallet-amount-actions"
                primary={<Typography className="amount">{isFiat ? `$${amount.toFixed(2)}` : amount}</Typography>}
                secondary={
                  <Stack direction="row" spacing={1}>
                    <Button size="small" className="deposit" onClick={() => handleChange(code, 2)}>
                      {t('Deposit')}
                    </Button>
                    <Button size="small" className="withdraw" onClick={() => handleChange(code, 3)}>
                      {t('Withdraw')}
                    </Button>
                  </Stack>
                }
              />
            </ListItem>
          );
        })}
      </List>
    </div>
  );

  return (
    <WalletListWrapper>
      <AccountContentCard title={t('Balance')}>
        <div className="wallet-balance-summary">
          <div>
            <span className="label">{t('Total Balance')}</span>
            <div className="amount">${cashWallets?.[0]?.totalAmount || '0.00'}</div>
          </div>
          <div>
            <span className="label">{t('Deposits Balance')}</span>
            <div className="amount">${cashWallets?.[0]?.amount || '0.00'}</div>
          </div>
          <div>
            <span className="label">{t('Total Bonus')}</span>
            <div className="amount">${cashWallets?.[0]?.nonCashAmount || '0.00'}</div>
          </div>
        </div>

        <div className="wallet-controls">
          <Stack direction="row" alignItems="center">
            <Switch checked={hideZero} onChange={() => setHideZero(!hideZero)} />
            <Typography variant="body2">{t('Hide 0 balance')}</Typography>
          </Stack>
          <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />
        </div>

        {cashWallets?.length > 0 && renderWalletList(cashWallets, t('Cash'), true)}
        {cryptoWallets?.length > 0 && renderWalletList(cryptoWallets, t('Crypto currency'), false)}

        {!filteredWallets?.length && (
          <Typography align="center" py={4} color="gray">
            {t('No wallets available')}
          </Typography>
        )}
      </AccountContentCard>
    </WalletListWrapper>
  );
};

export default WalletList;
