import React from 'react';
import { useSelector } from 'react-redux';
import CasinoTable from './CasinoTable';
import useBets from './useBets';

const LuckyBetsSection = () => {
  const { luckyBets, loading } = useSelector((state) => state.casino.casinoBets);
  const { columns, data } = useBets({ betData: luckyBets });

  return <CasinoTable columnsInput={columns} dataInput={data} loading={loading} currentTab="luckybets" />;
};
export default LuckyBetsSection;
