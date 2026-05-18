import React, { useState } from 'react';
import { Avatar, Box, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import { useSelector } from 'react-redux';
import useWallets from '../hooks/useWallets';
import WalletListWrapper from '../style';
import CustomSearchField from '../../../components/Common_UI/CustomSearchField';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import DataNotFound from '../../../components/Common_UI/DataNotFound/DataNotFound';
import { TransactionWrapper } from '../../style';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import { formatCurrencyWithComma } from '../../../helpers/helper';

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

  const { userData } = useSelector((state) => state?.profile);
  const cashWallets = filteredWallets?.filter((w) => w?.Currency?.type === 'fiat');
  const cryptoWallets = filteredWallets?.filter((w) => w?.Currency?.type === 'crypto');

  const renderWalletList = (wallets, sectionTitle, isFiat = false) => (
    <Box className="wallet-section">
      <Typography variant="subtitle2" className="wallet-section-title">
        {sectionTitle}
      </Typography>

      <TransactionWrapper>
        <List className="transactions-list">
          {wallets.map((wallet) => {
            // removed xrp wallet display
            if (wallet?.Currency?.code === 'XRP') return null;
            const code = wallet?.Currency?.code;
            const amount = Number(wallet?.totalAmount || 0);
            const iconSrc = wallet?.Currency?.symbol;

            return (
              <ListItem key={wallet.id}>
                <ListItemIcon>
                  <Avatar src={iconSrc} alt={code}>
                    {code?.[0]}
                  </Avatar>
                </ListItemIcon>

                <ListItemText primary={code} />

                <ListItemText
                  primary={isFiat ? `$${amount.toFixed(2)}` : amount}
                  secondary={
                    <Box className="wallet-btn-box">
                      <CustomButton buttonType="primary" onClick={() => handleChange(code, 2)}>
                        {t('Deposit')}
                      </CustomButton>
                      <CustomButton buttonType="secondary" onClick={() => handleChange(code, 3)}>
                        {t('Withdraw')}
                      </CustomButton>
                    </Box>
                  }
                />
              </ListItem>
            );
          })}
        </List>
      </TransactionWrapper>
    </Box>
  );

  return (
    <WalletListWrapper>
      <AccountContentCard title={t('Balance')}>
        <Box className="wallet-balance-summary">
          <Box className="wallet-balance-card">
            <Typography component="span" className="label-text">
              {t('TotalBalance')}
            </Typography>
            <Typography component="span" className="amount-text">
              {/* ${getWalletSum(cashWallets, 'totalAmount')} */}
              {formatCurrencyWithComma(Number(userData?.totalBalanaceInUsd || 0).toFixed(2))}
            </Typography>
          </Box>
          <Box className="wallet-balance-card">
            <Typography component="span" className="label-text">
              {t('DepositsBalance')}
            </Typography>
            <Typography component="span" className="amount-text">
              {/* ${cashWallets?.[0]?.amount || '0.00'} */}
              {/* ${getWalletSum(cashWallets, 'amount')} */}
              {formatCurrencyWithComma(Number(userData?.totalDeposit || 0).toFixed(2))}
            </Typography>
          </Box>
          <Box className="wallet-balance-card">
            <Typography component="span" className="label-text">
              {t('TotalBonus')}
            </Typography>
            <Typography component="span" className="amount-text">
              {/* ${getWalletSum(cashWallets, 'nonCashAmount')} */}
              {formatCurrencyWithComma(Number(userData?.totalBonus || 0).toFixed(2))}
            </Typography>
          </Box>
        </Box>

        <Box className="wallet-controls">
          <CustomTextField
            inputType="switchField"
            switchLabel={t('HideZeroBalance')}
            onChange={() => setHideZero(!hideZero)}
          />

          <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />
        </Box>

        {cashWallets?.length > 0 && renderWalletList(cashWallets, t('Cash'), true)}
        {cryptoWallets?.length > 0 && renderWalletList(cryptoWallets, t('CryptoCurrency'), false)}

        {!filteredWallets?.length && <DataNotFound label={t('NoWalletsAvailable')} />}
      </AccountContentCard>
    </WalletListWrapper>
  );
};

export default WalletList;
