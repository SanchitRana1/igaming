import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Typography } from '@mui/material';
import WalletList from '../components/WalletList';
import Deposit from '../components/Deposit';
import Withdraw from '../components/WithdrawDetails';
// import BuyCrypto from '../../../components/Common_Sections/DepositModalSection/components/sub-components/BuyCrypto';
import Tip from '../../../components/Common_Sections/DepositModalSection/components/sub-components/Tip';
import { setSelectedCurrencyStart } from '../../../redux-saga/transactions/transactions.redux';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';

const useWallets = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(1);
  const dispatch = useDispatch();
  const { userWallets, getWalletsLoading, activeWallet } = useSelector((state) => state.user);
  const fallbackCurrencyCode = useMemo(() => {
    if (activeWallet?.Currency?.code) return activeWallet.Currency.code;
    return userWallets?.[0]?.Currency?.code || null;
  }, [activeWallet?.Currency?.code, userWallets]);

  const handleTabChange = (eventOrCurrency, newValue) => {
    if (newValue === activeTab) return;
    const currencyCode =
      typeof eventOrCurrency === 'string' && eventOrCurrency ? eventOrCurrency : fallbackCurrencyCode;

    if (currencyCode) {
      dispatch(setSelectedCurrencyStart(currencyCode));
    }

    setActiveTab(newValue);
  };

  const linkTabs = [
    { label: t('balance'), value: 1, content: <WalletList handleChange={handleTabChange} /> },
    { label: t('deposit'), value: 2, content: <Deposit /> },
    { label: t('withdraw'), value: 3, content: <Withdraw /> },
    {
      label: t('buyCrypto'),
      value: 4,
      content: (
        <AccountContentCard title={t('buyCrypto')}>
          {/* <BuyCrypto /> */}
          {/* To be completed */}
          <Typography variant="h6" sx={{ textAlign: 'center', padding: '1.5rem 0' }}>
            {t('comingSoon')}
          </Typography>
        </AccountContentCard>
      ),
    },
    {
      label: t('tip'),
      value: 5,
      content: (
        <AccountContentCard title={t('tip')}>
          <Tip />
        </AccountContentCard>
      ),
    },
  ];
  // const { userWallets, getWalletsLoading } = useSelector((state) => state.user);

  return {
    activeTab,
    linkTabs,
    handleTabChange,
    userWallets,
    getWalletsLoading,
  };
};

export default useWallets;
