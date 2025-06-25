import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import WalletList from '../components/WalletList';
import Deposit from '../components/Deposit';
import Withdraw from '../components/WithdrawDetails';
import BuyCrypto from '../../../components/Common_Sections/DepositModalSection/components/sub-components/BuyCrypto';
import Tip from '../../../components/Common_Sections/DepositModalSection/components/sub-components/Tip';
import { setSelectedCurrencyStart } from '../../../redux-saga/transactions/transactions.redux';

const useWallets = () => {
  const [activeTab, setActiveTab] = useState(1);
  const dispatch = useDispatch();
  const handleTabChange = (currencyCode, newValue) => {
    if (newValue === activeTab) return;
    dispatch(setSelectedCurrencyStart(currencyCode));

    setActiveTab(newValue);
  };

  const linkTabs = [
    { label: 'Balance', value: 1, content: <WalletList handleChange={handleTabChange} /> },
    { label: 'Deposit', value: 2, content: <Deposit /> },
    { label: 'Withdraw', value: 3, content: <Withdraw /> },
    { label: 'Buy Crypto', value: 4, content: <BuyCrypto /> },
    { label: 'Tip', value: 5, content: <Tip /> },
  ];
  const { userWallets, getWalletsLoading } = useSelector((state) => state.user);

  return {
    activeTab,
    linkTabs,
    handleTabChange,
    userWallets,
    getWalletsLoading,
  };
};

export default useWallets;
