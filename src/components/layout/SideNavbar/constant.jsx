import React from 'react';
import FlagUSA from '@stock-images/flag-usa.webp';
import FlagBrazil from '@stock-images/flag-brazil.webp';
import HomeIcon from '@assets/icons/Home';
import PrematchIcon from '@assets/icons/PrematchIcon';
import LiveIcons from '@assets/icons/LiveIcons';
import HeartStrokeIcon from '@assets/icons/Heart-Stroke';
import RecentlyPlayedIcon from '@/assets/icons/Recently-Played';
import AffiliateIcon from '@assets/icons/Affiliate';
import RankingIcon from '@assets/icons/Ranking';
// import RocketIcon from '@assets/icons/Rocket';
// import ChallengeIcon from '@assets/icons/Challenge';
import DiamondIcon from '@assets/icons/Diamond';
import SlotIcon from '@assets/icons/Slot';
import LiveIcon from '@assets/icons/Live';
import GameShowsIcon from '@assets/icons/Game-Shows';
import TableGamesIcon from '@assets/icons/Table-Games';
import BlackjackIcon from '@assets/icons/Blackjack';
import BaccaratIcon from '@assets/icons/Baccarat';
import RouletteIcon from '@assets/icons/Roulette';
import ProviderIcon from '@assets/icons/Provider';
import HeadphoneSupportIcon from '@assets/icons/Headphone-Support';
import GiftBoxIcon from '@assets/icons/Gift-Box';
import CrownVIPIcon from '@assets/icons/Crown-VIP';
import TrophyIcon from '@assets/icons/Trophy';
import RaceIcon from '@assets/icons/Race';
// import ShareIcon from '@assets/icons/Share';
// import BetIcon from '@assets/icons/Bet';
import SettingIcon from '@assets/icons/Setting';
import TransactionIcon from '@assets/icons/Transaction';
// import ChallengeIcon from '../../../assets/icons/Challenge';

const sideNavBarContent = {
  // coinImg: '/assets/images/stock-images/b-coin.webp',
  coinImg: '/assets/images/stock-images/betski-token.webp',
  // buySellImg: '/assets/images/stock-images/buy-sell-img.webp',
  // dashboardImg: '/assets/images/stock-images/dashboard-img.webp',
  leaderboardIcon: { linkIcon: <RankingIcon />, linkText: 'Leaderboard', route: '/leaderboard' },
  racesIcon: { linkIcon: <RaceIcon />, linkText: 'Monthly Races', route: '/monthly-races' },
  primaryLinkContent: (location) => {
    const baseLinks = [
      { linkIcon: <HomeIcon />, linkText: 'Home', route: '/' },
      // { linkIcon: <AffiliateIcon />, linkText: 'Affiliate', route: '/affiliate' },
      // { linkIcon: <RocketIcon />, linkText: 'Rewards', route: '/' },
      // { linkIcon: <ChallengeIcon />, linkText: 'Challenges', route: '/casino' },
      { linkIcon: <CrownVIPIcon />, linkText: 'VIP', route: '/vip' },
      { linkIcon: <TrophyIcon />, linkText: 'Rewards', route: '/rewards' },
    ];
    if (!location?.pathname?.includes('/sportsbook')) {
      baseLinks.splice(
        1,
        0,
        { linkIcon: <HeartStrokeIcon />, linkText: 'Favorites', route: '/casino/favourites' },
        { linkIcon: <RecentlyPlayedIcon />, linkText: 'Recently Played', route: '/casino/recents' }
      );
    }
    return baseLinks;
  },
  sportsLinkContent: [
    { linkIcon: <LiveIcons />, linkText: 'Live', route: '/sportsbook/live' },
    { linkIcon: <PrematchIcon />, linkText: 'Prematch', route: '/sportsbook/prematch' },
  ],

  secondaryLinkContent: [
    // { linkIcon: <RaceIcon />, linkText: 'Weekly Races', route: '/weekly-races' },
    // { linkIcon: <RaceIcon />, linkText: 'Monthly Races', route: '/monthly-races' },
    // { linkIcon: <ShareIcon />, linkText: 'Referrals', route: '/account/referrals' },
    { linkIcon: <AffiliateIcon />, linkText: 'Affiliate', route: '/affiliate' },
    { linkIcon: <RankingIcon />, linkText: 'Leaderboard', route: '/leaderboard' },
    // { linkIcon: <ChallengeIcon />, linkText: 'Challenges', route: '/challenges' },
  ],

  gamesLinkContent: [
    { linkIcon: <DiamondIcon />, linkText: 'XP Originals', route: '/xp-originals' },
    { linkIcon: <SlotIcon />, linkText: 'Slots', route: '/slots' },
    { linkIcon: <LiveIcon />, linkText: 'Live Casino', route: '/live-casino' },
    { linkIcon: <GameShowsIcon />, linkText: 'Game Shows', route: '/game-shows' },
    { linkIcon: <TableGamesIcon />, linkText: 'Table Games', route: '/table-games' },
    { linkIcon: <BlackjackIcon />, linkText: 'Blackjack', route: '/blackjack' },
    { linkIcon: <BaccaratIcon />, linkText: 'Baccarat', route: '/baccarat' },
    { linkIcon: <RouletteIcon />, linkText: 'Roulette', route: '/roulette' },
    { linkIcon: <ProviderIcon />, linkText: 'Providers', route: '/providers' },
  ],

  myProfileLinkContent: [
    { linkIcon: <SettingIcon />, linkText: 'Profile', route: '/account/profile' },
    // { linkIcon: <BetIcon />, linkText: 'My Bets', route: '' },
    { linkIcon: <TransactionIcon />, linkText: 'Transactions', route: '/transactions' },
  ],

  racesLinkContent: [
    // { linkIcon: <RaceIcon />, linkText: 'Weekly Races', route: '/weekly-races' },
    // { linkIcon: <RaceIcon />, linkText: 'Monthly Races', route: '/monthly-races' },
    { linkIcon: <GiftBoxIcon />, linkText: 'All Promotions', route: '/promotions' },
  ],

  otherLinkContent: [
    { linkIcon: <HeadphoneSupportIcon />, linkText: 'Support', onClick: () => window.Intercom('show') },
  ],
};

export default sideNavBarContent;

export const languageList = (t) => [
  {
    icon: <img src={FlagUSA} alt="Flag" />,
    text: t('english'),
    value: 'EN',
  },
  // {
  //   icon: <img src={FlagBrazil} alt="Flag" />,
  //   text: t('portuguese'),
  //   value: 'PT',
  // },
  {
    icon: <img src={FlagBrazil} alt="Flag" />,
    text: t('spanish'),
    value: 'ES',
  },
  {
    icon: <img src={FlagBrazil} alt="Flag" />,
    text: t('polish'),
    value: 'PL',
  },
];

export const oddFormateList = (t) => [
  {
    icon: <img src={FlagUSA} alt="Flag" />,
    text: t('Decimal'),
    value: 'Decimal',
  },
  {
    icon: <img src={FlagBrazil} alt="Flag" />,
    text: t('American'),
    value: 'American',
  },
  {
    icon: <img src={FlagBrazil} alt="Flag" />,
    text: t('Fractional'),
    value: 'Fractional',
  },
];
export const oddsFormats = ['Decimal', 'American', 'Fractional'];
