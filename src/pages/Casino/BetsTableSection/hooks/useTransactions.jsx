import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAuthToken } from '@utils/tokenOps';
import { useTranslation } from 'react-i18next';
import { getAllCasinoBetsStart } from '../../../../redux-saga/casino/casinoBets/casinoBets.redux';

const useTransactions = () => {
  const { userData } = useSelector((state) => state.profile);
  const isLoggedIn = getAuthToken() && userData;
  const { t } = useTranslation();
  const linkTabs = isLoggedIn
    ? [
        { label: t('casinoBets'), value: 0, key: '' },
        { label: t('highRollers'), value: 1, key: 'highrollerBets' },
        { label: t('leaderboard'), value: 2, key: 'luckyBets' },
        { label: t('myBets'), value: 3, key: 'myBets' },
      ]
    : [
        { label: t('casinoBets'), value: 0, key: '' },
        { label: t('highRollers'), value: 1, key: 'highrollerBets' },
        { label: t('leaderboard'), value: 2, key: 'luckyBets' },
      ];

  const [transactionType, setTransactionType] = useState('all');

  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const [page, setPage] = useState(1);

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
    // setPage(1);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  // useEffect(() => {
  //   dispatch(getAllCasinoBetsStart({ isPage: 'bets', limit: 20 }));
  // }, []);

  useEffect(() => {
    // if (activeTab === 0) return; // already fetched

    switch (activeTab) {
      case 0: {
        dispatch(getAllCasinoBetsStart({ isPage: 'bets', limit: 10 }));
        break;
      }
      case 1: {
        dispatch(getAllCasinoBetsStart({ isPage: 'highroller', limit: 10 }));
        break;
      }
      case 2: {
        // Leaderboard data is fetched in the LuckyBets component
        break;
      }
      case 3: {
        dispatch(getAllCasinoBetsStart({ isPage: 'mybet', limit: 10 }));
        break;
      }
      default: {
        dispatch(getAllCasinoBetsStart());
        break;
      }
    }
  }, [activeTab, dispatch]);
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
