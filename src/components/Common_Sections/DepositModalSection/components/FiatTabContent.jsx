import React from 'react';
import { FiatTabContentWrapper } from './style';
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import DepositFiat from './sub-components/DepositFiat';
import WithDrawFiat from './sub-components/WithDrawFiat';

const tabs = [
  {
    value: 0,
    label: 'Deposit',
  },
  {
    value: 1,
    label: 'Withdraw',
  },
];

const tabPanels = [
  {
    value: 0,
    content: <DepositFiat />,
  },
  {
    value: 1,
    content: <WithDrawFiat />,
  },
];

const FiatTabContent = () => {
  console.log();

  return (
    <FiatTabContentWrapper className="fiat-tab-content-wrapper">
      <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs className="child-tabs" />
    </FiatTabContentWrapper>
  );
};

export default FiatTabContent;
