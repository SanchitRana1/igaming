import React from 'react';
import UserIcon from '../../../assets/icons/User';
import WalletIcon from '../../../assets/icons/Wallet';
import CrownVIPIcon from '../../../assets/icons/Crown-VIP';
import AffiliateIcon from '../../../assets/icons/Affiliate';
import BetIcon from '../../../assets/icons/Bet';
import TransactionIcon from '../../../assets/icons/Transaction';
import HeadphoneSupportIcon from '../../../assets/icons/Headphone-Support';
import LogoutIcon from '../../../assets/icons/Logout';

export const profileMenuList = (t, changePath, logoutFunc) => [
  // {
  //   title: t('profile'),
  //   icon: <UserIcon />,
  //   value: 'profile',
  //   onClick: () => changePath('/account/profile'),
  // },
  {
    title: t('myAccount'),
    icon: <UserIcon />,
    value: 'myAccount',
    onClick: () => changePath('/account/profile'),
  },
  {
    title: t('Wallets'),
    icon: <WalletIcon />,
    value: 'wallets',
    onClick: () => changePath('/account/wallets'),
  },
  {
    title: t('VIP'),
    icon: <CrownVIPIcon />,
    value: 'vip',
    onClick: () => changePath('/vip'),
  },
  {
    title: t('Affiliate'),
    icon: <AffiliateIcon />,
    value: 'affiliate',
    onClick: () => changePath('/affiliate'),
  },
  {
    title: t('myBets'),
    icon: <BetIcon />,
    value: 'myBets',
    onClick: () => changePath('/sportsbook/myBets'),
  },
  {
    title: t('transactions'),
    icon: <TransactionIcon />,
    value: 'Transactions',
    onClick: () => changePath('/Transactions'),
  },
  {
    title: t('LiveSupport'),
    icon: <HeadphoneSupportIcon />,
    value: 'support',
    onClick: () => window.Intercom('show'),
    //   const handleOtherClick = (link) => {
    //   if (link === 'Support') window.Intercom('show');
    // };
  },
  {
    title: t('logout'),
    icon: <LogoutIcon />,
    value: 'logout',
    onClick: logoutFunc,
  },
];
export const customGameId = ['179', '182', '186', '185', '181', '191', '180', '189', '190', '192', '183'];

export const walletMenuList = (t, changePath) => [
  {
    title: t('noDataFound'),
    value: 'profile',
    onClick: () => changePath('/profile'),
  },
];
