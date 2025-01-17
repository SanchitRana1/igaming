import React from 'react';
import CrownVIPIcon from '../../../assets/icons/Crown-VIP';
import GiftBoxIcon from '../../../assets/icons/Gift-Box';
import GroupIcon from '../../../assets/icons/Group';
import HeadphoneSupportIcon from '../../../assets/icons/Headphone-Support';
import ShareIcon from '../../../assets/icons/Share';
import ShieldIcon from '../../../assets/icons/Shield';
import EarthIcon from '../../../assets/icons/Earth';

const sideNavBarContent = {
  coinImg: '/assets/images/stock-images/bi-logo.webp',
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
    { linkIcon: <EarthIcon />, linkText: 'Language', route: '/language' },
  ],
};

export default sideNavBarContent;
