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
    value: 'joiningBonus',
    label: 'Joining Bonus',
  },
  {
    value: 'depositBonus',
    label: 'Deposit Bonus',
  },
];

export const casinoOptionList = [
  {
    value: 'all',
    label: 'All',
  },
  {
    value: 'credit',
    label: 'Win',
  },
  {
    value: 'debit',
    label: 'Debit',
  },
  {
    value: 'refund',
    label: 'Refund',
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
    value: 'success',
    label: 'Success',
  },
];
