import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useMediaQuery, useTheme } from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';
import CustomPagination from '../../../../components/Common_UI/CustomPagination/CustomPagination';
import UserProfileModal from '../../../../components/Common_UI/UserProfileModal';
import CasinoDetDetailsModal from './CasinoBetDetailsModal';

const transformSimpleBets = (betslipList) => betslipList;

const MyBets = ({ page, handlePageChange, isClickable = false, myBetTab = true }) => {
  const { myBets, loading, myBetsTotalPages } = useSelector((state) => state?.casino?.casinoBets);
  const { columns, data } = useBets({ betData: myBets, myBetTab });
  const [selectedBet, setSelectedBet] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const transformed = useMemo(() => transformSimpleBets(myBets, isMobile), [myBets, isMobile]);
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
        isClickable={isClickable}
        stickyHeader
        columns={columns}
        data={data}
        loading={loading}
        onRowClick={isClickable ? (_, rowIndex) => setSelectedBet(transformed[rowIndex]) : undefined}
        onProfileClick={isClickable && isLoggedIn ? handleOpenProfile : undefined}
      />
      {page && myBetsTotalPages > 0 && (
        <CustomPagination count={myBetsTotalPages || 1} page={page} onChange={handlePageChange} />
      )}

      <CasinoDetDetailsModal open={selectedBet} bet={selectedBet} onClose={() => setSelectedBet(null)} />
      <UserProfileModal open={isProfileOpen} onClose={handleClose} userId={selectedProfileUser?.userId} />
    </>
  );
};

export default MyBets;
