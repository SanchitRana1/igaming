import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useMediaQuery, useTheme } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';
import UserProfileModal from '../../../../components/Common_UI/UserProfileModal';
import CasinoDetDetailsModal from './CasinoBetDetailsModal';

const HighRollerBets = () => {
  const { highrollerBets, loading } = useSelector((state) => state.casino.casinoBets);
  const { columns, data } = useBets({ betData: highrollerBets });
  const [selectedBet, setSelectedBet] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const transformSimpleBets = (betslipList) => betslipList;

  const transformed = useMemo(() => transformSimpleBets(highrollerBets, isMobile), [highrollerBets]);
  const [selectedProfileUser, setSelectedProfileUser] = useState(null);

  const [isProfileOpen, setProfileOpen] = useState(false);
  const { isLoggedIn } = useSelector((state) => state?.auth);

  const handleClose = () => setProfileOpen(false);

  const handleOpenProfile = (user) => {
    setSelectedProfileUser(transformed[user]);
    setProfileOpen(true);
  };
  return (
    <>
      <CustomTable
        stickyHeader
        columns={columns}
        data={data}
        loading={loading}
        isClickable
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

export default HighRollerBets;
