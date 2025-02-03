import React from 'react';
import CrownVIPIcon from '../../../assets/icons/Crown-VIP';
import GiftBoxIcon from '../../../assets/icons/Gift-Box';
import GroupIcon from '../../../assets/icons/Group';
import HeadphoneSupportIcon from '../../../assets/icons/Headphone-Support';
import ShareIcon from '../../../assets/icons/Share';
import ShieldIcon from '../../../assets/icons/Shield';

const sideNavBarContent = {
  coinImg: '/assets/images/stock-images/b-logo.webp',
  buySellImg: '/assets/images/stock-images/buy-sell-img.webp',
  dashboardImg: '/assets/images/stock-images/dashboard-img.webp',
  primaryLinkContent: [
    { linkIcon: <CrownVIPIcon />, linkText: 'VIP Club', route: '/vip-club' },
    { linkIcon: <GiftBoxIcon />, linkText: 'Promotions', route: '/promotions' },
    { linkIcon: <ShareIcon />, linkText: 'Referrals', route: '/referrals' },
    { linkIcon: <GroupIcon />, linkText: 'Community', route: '/community' },
  ],

  secondaryLinkContent: [
    { linkIcon: <HeadphoneSupportIcon />, linkText: 'Support', route: '/support' },
    { linkIcon: <ShieldIcon />, linkText: 'Responsible Gambling', route: '/responsible-gambling' },
  ],
};

export default sideNavBarContent;

export const languageList = (t) => [
  {
    icon: <img src="../../../../public/assets/images/stock-images/flag-usa.webp" alt="Flag" />,
    text: t('english'),
    value: 'EN',
  },
  {
    icon: <img src="../../../../public/assets/images/stock-images/flag-brazil.webp" alt="Flag" />,
    text: t('portuguese'),
    value: 'PT',
  },
];
