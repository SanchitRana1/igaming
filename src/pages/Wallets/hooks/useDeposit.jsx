import { useState } from 'react';
import { useSelector } from 'react-redux';
import DepositCrypto from '../../../components/Common_Sections/DepositModalSection/components/sub-components/DepositCrypto';
import DepositFiat from '../../../components/Common_Sections/DepositModalSection/components/sub-components/DepositFiat';

const useDeposit = () => {
  const linkTabs = [
    { label: 'Crypto', value: 1, content: <DepositCrypto /> },
    { label: 'Fiat', value: 2, content: <DepositFiat /> },
  ];
  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const { userWallets, getWalletsLoading } = useSelector((state) => state.user);

  const handleTabChange = (_, newValue) => {
    if (newValue === activeTab) return;
    setActiveTab(newValue);
  };

  return {
    activeTab,
    linkTabs,
    handleTabChange,
    userWallets,
    getWalletsLoading,
  };
};

export default useDeposit;
