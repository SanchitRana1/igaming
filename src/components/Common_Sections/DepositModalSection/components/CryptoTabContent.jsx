import React from 'react';
import { useSelector } from 'react-redux';
import { CryptoTabContentWrapper } from './style';
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import usePaymentTransactionsHooks from '../hooks/usePaymentTransactionHook';
import Verification from './sub-components/Verification';

const CryptoTabContent = ({ handleClose }) => {
  const getCoutry = true;
  const { linkTabs, linkTabPanels, activeTab, handleTabChange } = usePaymentTransactionsHooks({
    handleClose,
    getCoutry,
  });
  const { userData } = useSelector((state) => state.profile);
  const { isProfileComplete } = userData || {};
  return (
    <CryptoTabContentWrapper className="crypto-tab-content-wrapper">
      {userData && !isProfileComplete ? (
        <Verification onlyProfile />
      ) : (
        <CustomTabs
          tabs={linkTabs}
          tabPanels={linkTabPanels}
          defaultValue={activeTab}
          onChange={handleTabChange}
          useButtonTabs={false}
          className="child-tabs"
        />
      )}
    </CryptoTabContentWrapper>
  );
};

export default CryptoTabContent;
