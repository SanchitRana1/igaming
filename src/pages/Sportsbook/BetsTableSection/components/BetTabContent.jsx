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

    const isOutright = betslip?.isOutrightBet ?? Bets?.[0]?.isOutrightBet ?? Bets?.[0]?.Match?.isMatch === false;
    const tournamentName =
      Bets?.[0]?.Tournament?.tournamentName?.[i18n?.language] ||
      Bets?.[0]?.Tournament?.tournamentName?.en ||
      Bets?.[0]?.tournamentName?.[i18n?.language] ||
      Bets?.[0]?.tournamentName?.en ||
      Bets?.[0]?.tournamentName ||
      '';

    const homeName = Bets[0]?.homeTeam?.teamName?.[i18n?.language] || Bets[0]?.homeTeam?.teamName?.en || '';
    const awayName = Bets[0]?.awayTeam?.teamName?.[i18n?.language] || Bets[0]?.awayTeam?.teamName?.en || '';
    const hasTeams = Boolean(homeName || awayName);
    const fallbackMatchName = isMobile
      ? hasTeams
        ? `${getInitials(homeName)} ${t('betsDetails.vs')} ${getInitials(awayName)}`
        : t('betsDetails.match')
      : hasTeams
        ? `${homeName} ${t('betsDetails.vs')} ${awayName}`
        : t('betsDetails.match');
    const matchName = isMultiple
      ? t('betsDetails.multiple')
      : isOutright && tournamentName
        ? tournamentName
        : fallbackMatchName;

    return {
      matchName,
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
      isOutrightBet: isOutright,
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
