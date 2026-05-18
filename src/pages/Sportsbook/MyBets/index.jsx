/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useMemo } from 'react';
import { Box } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
// import { useDispatch } from 'react-redux';
import BetIcon from '../../../assets/icons/Bet';
import useTransactions from './hooks/useTransactions';
import TransactionRow from './TransactionRow';
// import MyBetsGridBox from './MyBetsGridBox';
import CustomPagination from '../../../components/Common_UI/CustomPagination/CustomPagination';
import MyBetsWrapper from './style';
import MyBets from '../../Casino/BetsTableSection/components/MyBets';
// import { getAllCasinoBetsStart } from '../../../redux-saga/casino/casinoBets/casinoBets.redux';

const MyBetsSection = () => {
  const {
    t,
    activeTab,
    totalPage,
    page,
    loading,
    activeFilter,
    handleFilterChange,
    filterOption,
    // renderTransactionTypeList,
    linkTabs,
    handleTabChange,
    handlePageChange,
    date,
    setDate,
  } = useTransactions();

  // const dispatch = useDispatch();

  const linkTabPanels = useMemo(
    () =>
      linkTabs.map((tab) => ({
        content:
          tab.value === 1 ? (
            <MyBets page={page} handlePageChange={handlePageChange} myBetTab />
          ) : (
            <TransactionRow
              type={tab.label}
              date={date}
              setDate={setDate}
              activeFilter={activeFilter}
              filterOption={filterOption}
              setActiveFilter={handleFilterChange}
            />
          ),
        value: tab.value,
      })),
    [linkTabs, date, setDate, activeFilter]
  );

  // useEffect(() => {
  //   if (activeTab === 1) {
  //     // Fetch MyBets data
  //     dispatch(getAllCasinoBetsStart({ page, limit: 10, isPage: 'mybet' }));
  //   }
  // }, [activeTab,page]);
  // console.log("loading",loading)

  return (
    <MyBetsWrapper className="my-bets-wrapper">
      <Box className="my-bets-page-wrap">
        <Box className="my-bets-section">
          <Box className="my-bets-wrap">
            <CustomSectionHeading headingIcon={<BetIcon />} headingText={t('mybets')} />

            <CustomTabs
              tabs={linkTabs}
              tabPanels={linkTabPanels}
              defaultValue={activeTab}
              onChange={handleTabChange}
              useButtonTabs={false}
            />

            <CustomPagination count={totalPage} page={page} onChange={handlePageChange} disabled={loading} />
          </Box>
        </Box>
      </Box>
    </MyBetsWrapper>
  );
};

export default MyBetsSection;
