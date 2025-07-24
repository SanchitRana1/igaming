import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';
import BetDetailModal from './BetDetailsModal';

const transformSimpleBets = (betslipList) =>
  betslipList.map((betslip) => {
    const { User, stake, createdAt, Bets, betType, Currency } = betslip;

    const isMultiple = betType === 2;
    const totalPrice = Bets?.reduce((acc, b) => acc + (b?.price || 1), 0);

    return {
      matchName: isMultiple
        ? 'Multiple'
        : `${Bets[0]?.homeTeam?.teamName?.en || ''} vs ${Bets[0]?.awayTeam?.teamName?.en || ''}`,
      username: User?.userName || '',
      stake,
      Currency,
      price: totalPrice,
      createdAt,
      profileImage: '',
      isMultiple,
      fullData: { User, stake, createdAt, Bets, betType },
    };
  });

const BetTabContent = () => {
  const { bets, loading } = useSelector((state) => state.sportsbook.sportsBets);
  const [selectedBet, setSelectedBet] = useState(null);

  const transformed = useMemo(() => transformSimpleBets(bets), [bets]);

  const { columns, data } = useBets({ betData: transformed });

  return (
    <>
      <CustomTable
        stickyHeader
        isClickable
        columns={columns}
        data={data}
        loading={loading}
        onRowClick={(_, rowIndex) => setSelectedBet(transformed[rowIndex])}
      />
      {selectedBet && <BetDetailModal bet={selectedBet} onClose={() => setSelectedBet(null)} />}
    </>
  );
};

export default BetTabContent;
