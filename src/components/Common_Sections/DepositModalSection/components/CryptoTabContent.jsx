import React from 'react';
import { CryptoTabContentWrapper } from './style';
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import usePaymentTransactionsHooks from '../hooks/usePaymentTransactionHook';

const CryptoTabContent = ({ handleClose, restrictions, claimingWelcomeBonus }) => {
  const getCoutry = true;
  const { linkTabs, linkTabPanels, activeTab, handleTabChange } = usePaymentTransactionsHooks({
    handleClose,
    getCoutry,
    restrictions,
    claimingWelcomeBonus,
  });

  return (
    <CryptoTabContentWrapper className="crypto-tab-content-wrapper">
      <CustomTabs
        tabs={linkTabs}
        tabPanels={linkTabPanels}
        defaultValue={activeTab}
        onChange={handleTabChange}
        useButtonTabs={false}
        className="child-tabs"
      />
    </CryptoTabContentWrapper>
  );
};

export default CryptoTabContent;
