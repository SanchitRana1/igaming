import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useMediaQuery, useTheme } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';
import CasinoDetDetailsModal from './CasinoBetDetailsModal';
import UserProfileModal from '../../../../components/Common_UI/UserProfileModal';

const transformSimpleBets = (betslipList) => betslipList;

const BetTabContent = () => {
  const { bets, loading } = useSelector((state) => state.casino.casinoBets);
  const { columns, data } = useBets({ betData: bets });

  const [selectedBet, setSelectedBet] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const transformed = useMemo(() => transformSimpleBets(bets, isMobile), [bets]);
  const [selectedProfileUser, setSelectedProfileUser] = useState(null);

  const [isProfileOpen, setProfileOpen] = useState(false);
  const { isLoggedIn } = useSelector((state) => state?.auth);

  const handleClose = () => setProfileOpen(false);

  const handleOpenProfile = (user) => {
    setSelectedProfileUser(transformed[user]);
    if (transformed[user]?.isPrivate) {
      setProfileOpen(false);
    } else {
      setProfileOpen(true);
    }
  };

  return (
    <>
      <CustomTable
        isClickable
        stickyHeader
        columns={columns}
        data={data}
        loading={loading}
        onRowClick={(_, rowIndex) => {
          setSelectedBet(transformed[rowIndex]);
        }}
        onProfileClick={isLoggedIn && handleOpenProfile}
      />

      <CasinoDetDetailsModal open={selectedBet} bet={selectedBet} onClose={() => setSelectedBet(null)} />
      <UserProfileModal open={isProfileOpen} onClose={handleClose} userId={selectedProfileUser?.userId} />
    </>
  );
};

export default BetTabContent;
