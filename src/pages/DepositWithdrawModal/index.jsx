import React from 'react';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import usePaymentTransactionsHooks from './hooks/usePaymentTransactionHook';
import TransactionsModalWrapper from './style';
import GetCurrenciesList from './components/GetCurrencyList';

const TransactionsSection = ({ handleClose }) => {
  const getCoutry = true;
  const {
    linkTabs,
    linkTabPanels,
    activeTab,
    handleTabChange,
    currencyOptions,
    handleCurrency,
    showCurrencyModal,
    selectedCurrency,
    allCurrenyTypesLoading,
  } = usePaymentTransactionsHooks({ handleClose, getCoutry });

  return (
    <TransactionsModalWrapper className="transactions-modal-wrapper">
      {allCurrenyTypesLoading ? (
        <ThreeDotLoader />
      ) : showCurrencyModal ? (
        <GetCurrenciesList
          selectCurrency={selectedCurrency}
          currencyOptions={currencyOptions}
          handleCurrency={handleCurrency}
        />
      ) : (
        <CustomTabs
          tabs={linkTabs}
          tabPanels={linkTabPanels}
          defaultValue={activeTab}
          onChange={handleTabChange}
          useButtonTabs={false}
          variant="fullWidth"
          className="transactions-modal-tabs-wrapper"
        />
      )}
    </TransactionsModalWrapper>
  );
};

export default TransactionsSection;
