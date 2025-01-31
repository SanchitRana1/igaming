import { translateLanguage } from '../../../translation';

const headerContent = {
  brandLogoImg: '/assets/images/stock-images/brand-logo.webp',
  currencyIcon: '/assets/images/stock-images/currency-icon.webp',
  profileImg: '/assets/images/stock-images/profile-img.webp',
};
export default headerContent;

export const profileMenuList = (changePath, logoutFunc) => [
  {
    title: translateLanguage('profile'),
    value: 'profile',
    onClick: () => changePath('/account/profile'),
  },
  {
    title: translateLanguage('myAccount'),
    value: 'myAccount',
    onClick: () => changePath('/account/profile'),
  },
  {
    title: translateLanguage('logout'),
    value: 'logout',
    onClick: logoutFunc,
  },
];
