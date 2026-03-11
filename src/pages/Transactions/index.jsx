/* eslint-disable jsx-a11y/label-has-associated-control */
// import React, { useMemo} from 'react';
import React, { useMemo, useState } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import { useTranslation } from 'react-i18next';
import TransactionIcon from '../../assets/icons/Transaction';
import { CommonWrapper, TransactionWrapper } from '../style';
import DepositDetails from './components/DepositDetails';
import useTransactions from './hooks/useTransactions';
import CustomPagination from '../../components/Common_UI/CustomPagination/CustomPagination';

const TransactionsSection = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [activeTab, setActiveTab] = useState(3);
  const [page, setPage] = useState(1);
  const {
    // activeTab,
    transactions,
    totalPages,
    userTransactionLoading,
    linkTabs,
    handleTabChange,
    handlePageChange,
    date,
    transactionType,
    setTransactionType,
    setDate,
    renderTransactionTypeList,
    handleFilterClear,
    isClearDisabled,
  } = useTransactions(activeTab, setActiveTab, page, setPage);
  // } = useTransactions();
  const { t } = useTranslation();

  const linkTabPanels = useMemo(
    () =>
      linkTabs.map((tab) => ({
        content: (
          <DepositDetails
            type={tab}
            transactions={transactions}
            loading={userTransactionLoading}
            renderTransactionTypeList={renderTransactionTypeList}
            date={date}
            transactionType={transactionType}
            setTransactionType={setTransactionType}
            setDate={setDate}
            handleFilterClear={handleFilterClear}
            isClearDisabled={isClearDisabled}
          />
        ),
        value: tab.value,
      })),
    [linkTabs, transactions, userTransactionLoading]
  );

  return (
    <CommonWrapper className="common-wrapper">
      <TransactionWrapper className="profile-wrapper">
        <Box className="account-section">
          <Box className="account-wrap">
            <CustomSectionHeading headingIcon={<TransactionIcon />} headingText={t('transactions')} />

            <CustomTabs
              tabs={linkTabs}
              tabPanels={linkTabPanels}
              defaultValue={activeTab}
              onChange={handleTabChange}
              useButtonTabs={false}
              orientation={isSmallScreen ? 'horizontal' : 'vertical'}
              className="account-tabs-wrapper"
            />
          </Box>

          <CustomPagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            disabled={userTransactionLoading || !transactions.length}
          />
        </Box>
      </TransactionWrapper>
    </CommonWrapper>
  );
};

export default TransactionsSection;
