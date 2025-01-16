import React from 'react';
import { useSelector } from 'react-redux';
import CasinoTable from './CasinoTable';
import useBets from './useBets';

const HighRollerBetsSection = () => {
  const { highrollerBets, loading } = useSelector((state) => state.casino.casinoBets);
  const { columns, data } = useBets({ betData: highrollerBets });

  return <CasinoTable columnsInput={columns} dataInput={data} loading={loading} currentTab="highroller" />;
};
export default HighRollerBetsSection;
