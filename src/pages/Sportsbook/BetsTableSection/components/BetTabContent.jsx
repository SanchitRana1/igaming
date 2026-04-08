import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';
import BetDetailModal from './BetDetailsModal';
import UserProfileModal from '../../../../components/Common_UI/UserProfileModal';

const getInitials = (name) =>
  name
    ?.split(' ')
    .map((word) => word[0]?.toUpperCase())
    .join('');

const transformSimpleBets = (betslipList, isMobile, t, i18n) =>
  betslipList.map((betslip) => {
    const { User, stake, createdAt, Bets, betType, Currency, possibleWinAmount, multiPrice } = betslip;

    const isMultiple = betType === 2;
    const totalOdds = Bets?.reduce((acc, b) => acc * (Number(b?.outcome?.odd || b?.price) || 1), 1);

    const homeName = Bets[0]?.homeTeam?.teamName?.[i18n?.language] || Bets[0]?.homeTeam?.teamName?.en || '';
    const awayName = Bets[0]?.awayTeam?.teamName?.[i18n?.language] || Bets[0]?.awayTeam?.teamName?.en || '';

    return {
      matchName: isMultiple
        ? t('betsDetails.multiple')
        : isMobile
          ? `${getInitials(homeName)} ${t('betsDetails.vs')} ${getInitials(awayName)}`
          : `${homeName} ${t('betsDetails.vs')} ${awayName}`,
      username: User?.userName || '',
      isPrivate: User?.isPrivate || false,
      stake,
      Currency,
      price: totalOdds,
      multiPrice,
      createdAt,
      profileImage: '',
      isMultiple,
      possibleWinAmount,
      fullData: { User, stake, createdAt, Bets, betType },
    };
  });

const BetTabContent = ({ bets, type }) => {
  const { t, i18n } = useTranslation();
  const { loading } = useSelector((state) => state.sportsbook.sportsBets);
  const [selectedBet, setSelectedBet] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const transformed = useMemo(() => transformSimpleBets(bets, isMobile, t, i18n), [bets, t, isMobile, i18n]);
  const [selectedProfileUser, setSelectedProfileUser] = useState(null);

  const hidePlayerColumn = type === 'myBets';
  const { columns, data } = useBets({ betData: transformed, t, hidePlayerColumn });
  const [isProfileOpen, setProfileOpen] = useState(false);
  const handleClose = () => setProfileOpen(false);
  const { isLoggedIn } = useSelector((state) => state?.auth);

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
          showCurrencyBadge={type === 'myBets'}
        />
      )}

      <UserProfileModal open={isProfileOpen} onClose={handleClose} userId={selectedProfileUser?.fullData?.User?.id} />
    </>
  );
};

export default BetTabContent;
