import React from 'react';
import UploadIcon from '../../../assets/icons/Upload';
import UploadCircleIcon from '../../../assets/icons/Upload-Circle';
import { translateLanguage } from '../../../translation';

const imgPath = '/assets/images/stock-images/';
const t = translateLanguage;
const transactionsPageTabsTextContent = {
  transactionsTableContent: {
    depositContent: [
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
    ],

    withdrawContent: [
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.svg`,
        transactionIdText: '541642313464',
      },
    ],
  },
};

export default transactionsPageTabsTextContent;

export const bonusOptionList = [
  {
    value: 'all',
    label: t('all'),
  },
  // {
  //   value: 19,
  //   label: 'Joining Bonus',
  // },
  // {
  //   value: 12,
  //   label: 'Deposit Bonus',
  // },
  {
    value: 20,
    label: t('levelUpBonus'),
  },
  {
    value: 21,
    label: t('tierUpBonus'),
  },
  {
    value: 22,
    label: t('VipTransferBonus'),
  },
  {
    value: 24,
    label: t('dailyBonus'),
  },
  {
    value: 25,
    label: t('weeklyBonus'),
  },
  {
    value: 26,
    label: t('monthlyBonus'),
  },
  {
    value: 27,
    label: t('dailyCalendarBonus'),
  },
  {
    value: 28,
    label: t('instantRakeback'),
  },
];

export const casinoOptionList = [
  {
    value: 'all',
    label: 'All',
  },
  {
    value: 'win',
    label: 'Win',
  },
  {
    value: 'bet',
    label: 'Bet',
  },
  // {
  //   value: 'refund',
  //   label: 'Refund',
  // },
  {
    value: 'rollback',
    label: 'Rollback',
  },
];

export const depositOptionList = [
  {
    value: 'all',
    label: 'All',
  },
  // {
  //   value: 'waiting',
  //   label: 'Waiting',
  // },
  {
    value: 'success',
    label: 'Success',
  },
  {
    value: 'failed',
    label: 'Failed',
  },
];

export const sportsbookOptionList = [
  {
    value: 'all',
    label: 'All',
  },
  {
    value: '-1',
    label: 'Cancelled',
  },
  {
    value: '1',
    label: 'Loser',
  },
  {
    value: '2',
    label: 'Winner',
  },
  {
    value: '3',
    label: 'Refund',
  },
  {
    value: '4',
    label: 'Half Lost',
  },
  {
    value: '5',
    label: 'Half Won',
  },
  {
    value: '6',
    label: 'Placed',
  },
  {
    value: '7',
    label: 'Cashout',
  },
  {
    value: '8',
    label: 'Rollback',
  },
  {
    value: '9',
    label: 'Agent Commission',
  },
];

export const BET_STANDARD_SETTLEMENT_CODES = {
  '-1': 'CANCELED',
  1: 'LOSER',
  2: 'WINNER',
  3: 'REFUND',
  4: 'HALF_LOST',
  5: 'HALF_WON',
  6: 'PLACED',
  7: 'CASH_OUT',
  8: 'ROLLBACK',
  9: 'AGENT_COMMISSION',
};
