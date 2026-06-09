import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { FiatTabContentWrapper } from './style';
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import DepositFiat from './sub-components/DepositFiat';
import WithDrawFiat from './sub-components/WithDrawFiat';
import Verification from './sub-components/Verification';
import TabDisabled from './TabDisabled';

const FiatTabContent = ({ handleClose, restrictions }) => {
  const { t } = useTranslation();
  const tabs = [
    { value: 0, label: t('deposit') },
    { value: 1, label: t('withdraw') },
  ];
  const tabPanels = useMemo(
    () => [
      {
        value: 0,
        content: restrictions?.deposit ? <TabDisabled /> : <DepositFiat handleClose={handleClose} />,
      },
      {
        value: 1,
        content: restrictions?.withdraw ? <TabDisabled /> : <WithDrawFiat handleClose={handleClose} />,
      },
    ],
    [restrictions?.deposit, restrictions?.withdraw, handleClose]
  );

  const { userData } = useSelector((state) => state.profile);
  const {
    isProfileComplete,
    // emailVerified
  } = userData || {};

  return (
    <FiatTabContentWrapper className="fiat-tab-content-wrapper">
      {/* {(userData && !isProfileComplete) || !emailVerified ? ( */}
      {userData && !isProfileComplete ? (
        <Verification />
      ) : (
        <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs={false} className="child-tabs" />
      )}
    </FiatTabContentWrapper>
  );
};

export default FiatTabContent;
