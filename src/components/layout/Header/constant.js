const headerContent = {
  brandLogoImg: '/assets/images/stock-images/brand-logo.webp',
  currencyIcon: '/assets/images/stock-images/currency-icon.webp',
  profileImg: '/assets/images/stock-images/profile-img.webp',
};
export default headerContent;

export const profileMenuList = (t, changePath, logoutFunc) => [
  {
    title: t('profile'),
    value: 'profile',
    onClick: () => changePath('/account/profile'),
  },
  {
    title: t('myAccount'),
    value: 'myAccount',
    onClick: () => changePath('/account/profile'),
  },
  {
    title: t('logout'),
    value: 'logout',
    onClick: logoutFunc,
  },
];

export const walletMenuList = (changePath, logoutFunc) => [
  {
    title: 'profile',
    value: 'profile',
    onClick: () => changePath('/profile'),
  },
  {
    title: 'my account',
    value: 'myAccount',
    onClick: () => changePath('/myAccount'),
  },
  {
    title: 'logout',
    value: 'logout',
    onClick: logoutFunc,
  },
];
