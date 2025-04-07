import React from 'react';
import HomeIcon from '../../../../../../assets/icons/Home';
import CasinoIcon from '../../../../../../assets/icons/Casino';
import SportsIcon from '../../../../../../assets/icons/Sports';
import WalletIcon from '../../../../../../assets/icons/Wallet';
import ChatIcon from '../../../../../../assets/icons/Chat';

const mobileNavbarTextContent = [
  { linkText: 'Casino', href: '/casino', linkIcon: <CasinoIcon /> },
  { linkText: 'Sports', href: '/sports', linkIcon: <SportsIcon /> },
  { linkText: 'Home', href: '/', linkIcon: <HomeIcon /> },
  { linkText: 'Wallet', href: '/wallet', linkIcon: <WalletIcon /> },
  { linkText: 'Chat', href: '/chat', linkIcon: <ChatIcon /> },
];

export default mobileNavbarTextContent;
