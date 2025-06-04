import React from 'react';
import { CryptoTabContentWrapper } from './style';
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import BuyCrypto from './sub-components/BuyCrypto';
import DepositCrypto from './sub-components/DepositCrypto';
import Withdraw from './sub-components/Withdraw';

const tabs = [
  {
    value: 0,
    label: 'Deposit',
  },
  {
    value: 1,
    label: 'Withdraw',
  },
  {
    value: 2,
    label: 'Buy Crypto',
  },
];

const tabPanels = [
  {
    value: 0,
    content: <DepositCrypto />,
  },
  {
    value: 1,
    content: <Withdraw />,
  },
  {
    value: 2,
    content: <BuyCrypto />,
  },
];

const CryptoTabContent = () => {
  console.log();

  return (
    <CryptoTabContentWrapper className="crypto-tab-content-wrapper">
      <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs className="child-tabs" />
    </CryptoTabContentWrapper>
  );
};

export default CryptoTabContent;
