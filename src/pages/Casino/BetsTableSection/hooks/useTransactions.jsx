import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAuthToken } from '@utils/tokenOps';
import { getAllCasinoBetsStart } from '../../../../redux-saga/casino/casinoBets/casinoBets.redux';

const useTransactions = () => {
  const { userData } = useSelector((state) => state.profile);
  const isLoggedIn = getAuthToken() && userData;

  const linkTabs = isLoggedIn
    ? [
        { label: 'Bets', value: 0 },
        { label: 'High Rollers', value: 1 },
        { label: 'Weekly Race', value: 2 },
        { label: 'My Bets', value: 3 },
      ]
    : [
        { label: 'Bets', value: 0 },
        { label: 'High Rollers', value: 1 },
        { label: 'Weekly Race', value: 2 },
      ];

  const [transactionType, setTransactionType] = useState('all');

  const dispatch = useDispatch();
  const { transactions, loading: userTransactionLoading } = useSelector((state) => state.casino.casinoBets);

  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const [page, setPage] = useState(1);

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
    // setPage(1);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    switch (activeTab) {
      case 0: {
        dispatch(getAllCasinoBetsStart({ isPage: 'bets' }));
        break;
      }
      case 1: {
        dispatch(getAllCasinoBetsStart({ isPage: 'highroller' }));
        break;
      }
      case 2: {
        dispatch(getAllCasinoBetsStart({ isPage: 'luckybet' }));
        break;
      }
      case 3: {
        dispatch(getAllCasinoBetsStart({ isPage: 'mybet' }));
        break;
      }
      default: {
        dispatch(getAllCasinoBetsStart());
        break;
      }
    }
  }, [activeTab, dispatch, userData]);
  return {
    activeTab,
    transactions,
    page,
    userTransactionLoading,
    linkTabs,
    transactionType,
    setTransactionType,
    handleTabChange,
    handlePageChange,
  };
};

export default useTransactions;
