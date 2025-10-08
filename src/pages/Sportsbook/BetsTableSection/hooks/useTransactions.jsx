import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getAuthToken } from '@utils/tokenOps';
import { getAllSportsBetsStart } from '../../../../redux-saga/sportsbook/sportsBets/sportsBets.redux';

const useTransactions = (preventAutoLoad = false) => {
  const { t } = useTranslation();
  const { userData } = useSelector((state) => state.profile);
  const isLoggedIn = getAuthToken() && userData;

  const linkTabs = isLoggedIn
    ? [
        { label: t('transactionsPage.latestBets'), value: 0, key: '' },
        { label: t('transactionsPage.highRollers'), value: 1, key: 'highrollerBets' },
        // { label: t('transactions.weeklyRace'), value: 2, key: 'luckyBets' },
        { label: t('transactionsPage.myBets'), value: 3, key: 'myBets' },
      ]
    : [
        { label: t('transactionsPage.latestBets'), value: 0, key: '' },
        { label: t('transactionsPage.highRollers'), value: 1, key: 'highrollerBets' },
        // { label: t('transactions.weeklyRace'), value: 2, key: 'luckyBets' },
      ];

  const [transactionType, setTransactionType] = useState('all');
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const [page, setPage] = useState(1);

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    if (preventAutoLoad) return;
    switch (activeTab) {
      case 0:
        dispatch(getAllSportsBetsStart({ isPage: 'bets' }));
        break;
      case 1:
        dispatch(getAllSportsBetsStart({ isPage: 'highroller' }));
        break;
      case 2:
        dispatch(getAllSportsBetsStart({ isPage: 'luckybet' }));
        break;
      case 3:
        dispatch(getAllSportsBetsStart({ isPage: 'mybet' }));
        break;
      default:
        dispatch(getAllSportsBetsStart());
    }
  }, [activeTab, dispatch, userData, preventAutoLoad]);

  return {
    activeTab,
    page,
    linkTabs,
    transactionType,
    setTransactionType,
    handleTabChange,
    handlePageChange,
  };
};

export default useTransactions;
