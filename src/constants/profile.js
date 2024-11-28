import { DepositProfileIcon } from 'components/ui-kit/Icons/iconComponents/DepositProfileIcon';
import { RefferralsProfileIcon } from 'components/ui-kit/Icons/iconComponents/RefferralsProfileIcon';
import UsersProfile from 'pages/Profile/UsersProfile/index';
// import Withdrawals from 'pages/Profile/Withdrawals/index';
// import SportsBetList from 'pages/Profile/SportsBetList/index';
import CasinoBetList from 'pages/Profile/CasinoBetList/index';
// import CryptoDeposit from 'pages/Profile/CryptoDeposit/index';
import Verification from 'pages/Profile/Verification/index';
import UsersTransactions from 'pages/Profile/UsersTransactions/index';
import Limits from 'pages/Profile/Limits/index';
import { WithdrawalsIcon } from 'components/ui-kit/Icons/iconComponents/WithdrawalsIcon';
// import { SportsBookGreyIcon } from 'components/ui-kit/Icons/iconComponents/SportsBookGreyIcon';
// import { CasinoTransactionIcon } from 'components/ui-kit/Icons/iconComponents/CasinoTransactionIcon';
import { LimitsIcon } from 'components/ui-kit/Icons/iconComponents/LimitsIcon';
// import SupportAgentIcon from '@mui/icons-material/SupportAgent';
// import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { LogOutGreyIcon } from 'components/ui-kit/Icons/iconComponents/LogOutGreyIcon';
import { ProfileGreyIcon } from 'components/ui-kit/Icons/iconComponents/ProfileGreyIcon';
import Deposit from 'pages/Profile/Deposit/index';
// import DepositAmount from 'pages/Profile/DepositAmount/index';
import WithdrawAmount from 'pages/Profile/WithdrawAmount/index';
// import { LoyaltyBonusIcon } from 'components/ui-kit/Icons/iconComponents/LoyaltyBonusIcon';
// import MyBonuses from 'pages/Profile/MyBonuses/index';
// import Referrals from 'pages/Profile/Referrals/index';
// import DisputeResolution from 'pages/Profile/DisputeResolution/index';
import { MonetizationOn, CasinoOutlined } from "@mui/icons-material/index";
// import { Casino } from "@mui/icons-material/index";
// import { CasinoOutlined } from "@mui/icons-material/index";
import { ROUTE_PATHS } from './index';

export const profileSidebarOptions = [
  {
    path: [ROUTE_PATHS.PROFILE],
    name: 'profile',
    Component: UsersProfile,
    Icon: ProfileGreyIcon,
    isActive: true,
  },
  {
    path: [ROUTE_PATHS.TRANSACTIONS],
    name: 'accountMenuTransactions',
    Component: UsersTransactions,
    Icon: MonetizationOn,
    isActive: true,
  },
  // {
  //   path: ROUTE_PATHS.WITHDRAWALS,
  //   name: 'withdrawals',
  //   Component: Withdrawals,
  //   Icon: WithdrawalsIcon,
  //   isActive: false,
  // },
  {
    path: [ROUTE_PATHS.WITHDRAWAMOUNT],
    name: 'Withdraw',
    Component: WithdrawAmount,
    Icon: WithdrawalsIcon,
    isActive: true,
  },
  {
    path: [ROUTE_PATHS.DEPOSIT],
    name: 'Deposit',
    Component: Deposit,
    Icon: DepositProfileIcon,
    isActive: true,
  },
  // {
  //   path: ROUTE_PATHS.MY_BONUSES,
  //   name: 'myBonuses',
  //   Component: MyBonuses,
  //   Icon: LoyaltyBonusIcon,
  //   isActive: true,
  // },
  // {
  // 	path: ROUTE_PATHS.SPORTS_BET,
  // 	name: 'sportsbookTransactions',
  // 	Component: SportsBetList,
  // 	Icon: SportsBookGreyIcon,
  // 	isActive: true,
  // },
  {
    path: [ROUTE_PATHS.CASINO_BET],
    name: 'casinoTransactions',
    Component: CasinoBetList,
    Icon: CasinoOutlined,
    isActive: true,
  },
  {
    path: [ROUTE_PATHS.DEPOSIT],
    name: 'deposit',
    Component: Deposit,
    Icon: DepositProfileIcon,
    isActive: false,
  },
  // {
  //   path: ROUTE_PATHS.DISPUTE_RESOLUTION,
  //   name: ' Raise A Dispute ',
  //   Component: DisputeResolution,
  //   Icon: SupportAgentIcon,
  //   isActive: true,
  // },
  {
    path: [ROUTE_PATHS.LIMITS, ROUTE_PATHS.CASINO_LIMITS, ROUTE_PATHS.SPORTS_LIMITS],
    name: 'My Limit',
    Component: Limits,
    Icon: LimitsIcon,
    isActive: true,
  },
  {
    path: [ROUTE_PATHS.VERIFICATION],
    name: 'Verify',
    Component: Verification,
    Icon: RefferralsProfileIcon,
    isActive: true,
  },
  // {
  //   path: ROUTE_PATHS.REFERRALS,
  //   name: 'Referrals',
  //   Component: Referrals,
  //   Icon: PersonAddAlt1Icon,
  //   isActive: true,
  // },

  {
    path: 'accountMenuLogout',
    name: 'accountMenuLogout',
    Component: null,
    Icon: LogOutGreyIcon,
    isLogout: true,
    isActive: true,
  },
];

export const MY_BONUS_STATUS = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Pending',
    value: 'pending',
  },
  {
    label: 'Active',
    value: 'active',
  },
  {
    label: 'Cancelled',
    value: 'cancelled',
  },
  {
    label: 'Forfitted',
    value: 'forfitted',
  },
  {
    label: 'Expired',
    value: 'expired',
  },
  {
    label: 'Claimed',
    value: 'claimed',
  },
  {
    label: 'In Process',
    value: 'in_process',
  },
  {
    label: 'Lapsed',
    value: 'lapsed',
  },
  {
    label: 'Zeroed Out',
    value: 'zeroed_out',
  },
];
export const DISPUTE_STATUS = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Pending',
    value: 'pending',
  },
  {
    label: 'Active',
    value: 'active',
  },
  {
    label: 'Resolved',
    value: 'resolved',
  },
  {
    label: 'Reopened',
    value: 'reopened',
  },
];
