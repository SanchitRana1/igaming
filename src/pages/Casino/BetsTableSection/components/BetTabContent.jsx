import React from 'react';
import { useSelector } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';

const BetTabContent = () => {
  const { transactions, loading } = useSelector((state) => state.casino.casinoBets);
  const { columns, data } = useBets({ betData: transactions });
  return <CustomTable stickyHeader columns={columns} data={data} loading={loading} />;
};

export default BetTabContent;
