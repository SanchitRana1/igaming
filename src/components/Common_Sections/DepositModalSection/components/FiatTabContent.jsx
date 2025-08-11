import React from 'react';
import { useSelector } from 'react-redux';
import { FiatTabContentWrapper } from './style';
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import DepositFiat from './sub-components/DepositFiat';
import WithDrawFiat from './sub-components/WithDrawFiat';
import Verification from './sub-components/Verification';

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
  const { userData } = useSelector((state) => state.profile);
  const { isProfileComplete, emailVerified } = userData;

  return (
    <FiatTabContentWrapper className="fiat-tab-content-wrapper">
      {(userData && !isProfileComplete) || !emailVerified ? (
        <Verification userData={userData} isProfileComplete={isProfileComplete} emailVerified={emailVerified} />
      ) : (
        <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs className="child-tabs" />
      )}
    </FiatTabContentWrapper>
  );
};

export default FiatTabContent;
