import React from 'react';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import usePaymentTransactionsHooks from './hooks/usePaymentTransactionHook';
import TransactionsModalWrapper from './style';

const TransactionsSection = ({ handleClose }) => {
  const { linkTabs, linkTabPanels, activeTab, handleTabChange } = usePaymentTransactionsHooks({ handleClose });

  return (
    <TransactionsModalWrapper className="transactions-modal-wrapper">
      <CustomTabs
        tabs={linkTabs}
        tabPanels={linkTabPanels}
        defaultValue={activeTab}
        onChange={handleTabChange}
        useButtonTabs={false}
        variant="fullWidth"
        className="transactions-modal-tabs-wrapper"
      />
    </TransactionsModalWrapper>
  );
};

export default TransactionsSection;
