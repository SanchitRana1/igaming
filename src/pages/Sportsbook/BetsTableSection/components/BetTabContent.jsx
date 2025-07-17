import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';

const transformSimpleBets = (betslipList) =>
  betslipList.flatMap((betslip) => {
    const { User, stake, createdAt, Bets } = betslip;
    return Bets.map((bet) => ({
      matchName: `${bet?.homeTeam?.teamName?.en || ''} vs ${bet?.awayTeam?.teamName?.en || ''}`,
      username: User?.userName || '',
      stake,
      price: bet?.price,
      createdAt,
      profileImage: '',
    }));
  });

const BetTabContent = () => {
  const { bets, loading } = useSelector((state) => state.sportsbook.sportsBets);

  const transformed = useMemo(() => transformSimpleBets(bets), [bets]);

  const { columns, data } = useBets({ betData: transformed });

  return <CustomTable stickyHeader columns={columns} data={data} loading={loading} />;
};

export default BetTabContent;
