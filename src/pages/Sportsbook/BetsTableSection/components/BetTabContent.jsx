import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useMediaQuery, useTheme } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';
import BetDetailModal from './BetDetailsModal';
import UserProfileModal from '../../../../components/Common_UI/UserProfileModal';

const getInitials = (name) =>
  name
    ?.split(' ')
    .map((word) => word[0]?.toUpperCase())
    .join('');

const transformSimpleBets = (betslipList, isMobile) =>
  betslipList.map((betslip) => {
    const { User, stake, createdAt, Bets, betType, Currency, possibleWinAmount } = betslip;

    const isMultiple = betType === 2;
    const totalPrice = Bets?.reduce((acc, b) => acc + (b?.price || 1), 0);

    return {
      matchName: isMultiple
        ? 'Multiple'
        : isMobile
          ? `${getInitials(Bets[0]?.homeTeam?.teamName?.en || '')} vs ${getInitials(Bets[0]?.awayTeam?.teamName?.en)}`
          : `${Bets[0]?.homeTeam?.teamName?.en || ''} vs ${Bets[0]?.awayTeam?.teamName?.en || ''}`,
      username: User?.userName || '',
      stake,
      Currency,
      price: totalPrice,
      createdAt,
      profileImage: '',
      isMultiple,
      possibleWinAmount,
      fullData: { User, stake, createdAt, Bets, betType },
    };
  });

const BetTabContent = ({ bets }) => {
  const { loading } = useSelector((state) => state.sportsbook.sportsBets);
  const [selectedBet, setSelectedBet] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const transformed = useMemo(() => transformSimpleBets(bets, isMobile), [bets]);
  const [selectedProfileUser, setSelectedProfileUser] = useState(null);

  const { columns, data } = useBets({ betData: transformed });
  const [isProfileOpen, setProfileOpen] = useState(false);
  const handleClose = () => setProfileOpen(false);
  const { isLoggedIn } = useSelector((state) => state?.auth);

  const handleOpenProfile = (user) => {
    setSelectedProfileUser(transformed[user]);
    setProfileOpen(true);
  };

  return (
    <>
      <CustomTable
        stickyHeader
        isClickable
        columns={columns}
        data={data}
        loading={loading}
        onRowClick={(_, rowIndex) => {
          setSelectedBet(transformed[rowIndex]);
        }}
        onProfileClick={isLoggedIn && handleOpenProfile}
      />
      {selectedBet && (
        <BetDetailModal
          bet={selectedBet}
          onClose={() => setSelectedBet(null)}
          betSlipId={selectedBet?.fullData?.Bets?.[0]?.betslipId}
        />
      )}
      <UserProfileModal open={isProfileOpen} onClose={handleClose} userId={selectedProfileUser?.fullData?.User?.id} />
    </>
  );
};

export default BetTabContent;
