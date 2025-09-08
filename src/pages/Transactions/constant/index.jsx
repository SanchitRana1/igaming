import React from 'react';
import UploadIcon from '../../../assets/icons/Upload';
import UploadCircleIcon from '../../../assets/icons/Upload-Circle';

const imgPath = '/assets/images/stock-images/';

const transactionsPageTabsTextContent = {
  transactionsTableContent: {
    depositContent: [
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
    ],

    withdrawContent: [
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Successful',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
      {
        transactionIcon: <UploadCircleIcon />,
        transactionStatusText: 'Failed',
        DateTimeText: '3:59 PM 1/1/2025',
        transactionAmountText: '$5,000',
        transactionCurrencyIcon: `${imgPath}dollar-yellow.webp`,
        transactionIdText: '541642313464',
      },
    ],
  },
};

export default transactionsPageTabsTextContent;

export const bonusOptionList = [
  {
    value: 'all',
    label: 'All',
  },
  {
    value: 'JOINING_BONUS',
    label: 'Joining Bonus',
  },
  {
    value: 'DEPOSIT_BONUS_CLAIM',
    label: 'Deposit Bonus',
  },
  {
    value: 'REFER_A_FRIEND_BONUS',
    label: 'Referrel Bonus',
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
  {
    value: 'expired',
    label: 'Expired',
  },
  {
    value: 'pending',
    label: 'Pending',
  },
  {
    value: 'waiting',
    label: 'Waiting',
  },
  {
    value: 'success',
    label: 'Success',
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
