import React from 'react';
import { CryptoTabContentWrapper } from './style';
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import BuyCrypto from './sub-components/BuyCrypto';
import Deposit from './sub-components/Deposit';
import Withdraw from './sub-components/Withdraw';

const tabs = [
  {
    value: 0,
    label: 'Buy Crypto',
  },
  {
    value: 1,
    label: 'Deposit',
  },
  {
    value: 2,
    label: 'Withdraw',
  },
];

const tabPanels = [
  {
    value: 0,
    content: <BuyCrypto />,
  },
  {
    value: 1,
    content: <Deposit />,
  },
  {
    value: 2,
    content: <Withdraw />,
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
