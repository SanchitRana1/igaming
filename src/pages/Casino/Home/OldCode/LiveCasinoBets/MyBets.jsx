import React from 'react';
import { useSelector } from 'react-redux';
import CasinoTable from './CasinoTable';
import useBets from './useBets';

const MyBetsSection = () => {
  const { myBets, loading } = useSelector((state) => state.casino.casinoBets);
  const { columns, data } = useBets({ betData: myBets });

  return <CasinoTable columnsInput={columns} dataInput={data} loading={loading} currentTab="mybets" />;
};
export default MyBetsSection;
