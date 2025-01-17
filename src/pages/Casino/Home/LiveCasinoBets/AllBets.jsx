import React from 'react';
import { useSelector } from 'react-redux';
import CasinoTable from './CasinoTable';
import useBets from './useBets';

const AllBetsSection = () => {
  const { bets, loading } = useSelector((state) => state.casino.casinoBets);
  const { columns, data } = useBets({ betData: bets });
  return <CasinoTable columnsInput={columns} dataInput={data} loading={loading} currentTab="allbets" />;
};
export default AllBetsSection;
