export const profileMenuList = (t, changePath, logoutFunc) => [
  // {
  //   title: t('profile'),
  //   value: 'profile',
  //   onClick: () => changePath('/account/profile'),
  // },
  {
    title: t('myAccount'),
    value: 'myAccount',
    onClick: () => changePath('/account/profile'),
  },
  {
    title: t('Wallets'),
    value: 'wallets',
    onClick: () => changePath('/account/wallets'),
  },
  {
    title: 'VIP',
    value: 'vip',
    onClick: () => changePath('/vip'),
  },
  {
    title: 'Affiliate',
    value: 'affiliate',
    onClick: () => changePath('/affiliate'),
  },
  {
    title: t('myBets'),
    value: 'myBets',
    onClick: () => changePath('/sportsbook/myBets'),
  },
  {
    title: t('transactions'),
    value: 'Transactions',
    onClick: () => changePath('/Transactions'),
  },
  {
    title: 'Live Support',
    value: 'support',
    onClick: () => window.Intercom('show'),
    //   const handleOtherClick = (link) => {
    //   if (link === 'Support') window.Intercom('show');
    // };
  },
  {
    title: t('logout'),
    value: 'logout',
    onClick: logoutFunc,
  },
];
export const customGameId = ['179', '182', '186', '185', '181', '191', '180', '189', '190'];

export const walletMenuList = (changePath) => [
  {
    title: 'No data found',
    value: 'profile',
    onClick: () => changePath('/profile'),
  },
];
