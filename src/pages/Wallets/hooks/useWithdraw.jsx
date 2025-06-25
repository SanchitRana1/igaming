import { useState } from 'react';
import { useSelector } from 'react-redux';
import WithDrawFiat from '../../../components/Common_Sections/DepositModalSection/components/sub-components/WithDrawFiat';
import Withdraw from '../../../components/Common_Sections/DepositModalSection/components/sub-components/Withdraw';

const useWithdraw = () => {
  const linkTabs = [
    { label: 'Crypto', value: 1, content: <Withdraw /> },
    { label: 'Fiat', value: 2, content: <WithDrawFiat /> },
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

export default useWithdraw;
