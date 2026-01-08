import React, { useState, useEffect } from 'react';
import { Box, MenuItem, Typography, CircularProgress, Badge } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import RewardInstantIcon from '../../../../assets/icons/Reward-Instant';
import RewardDailyIcon from '../../../../assets/icons/Reward-Daily';
import RewardWeeklyIcon from '../../../../assets/icons/Reward-Weekly';
import RewardMonthlyIcon from '../../../../assets/icons/Reward-Monthly';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';
import RaceSection from '../../../Common_Sections/RaceSection';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import CustomTooltip from '../../../Common_UI/CustomTooltip';
import useRewardDropdown from './hooks/useRewardDropdown';
import ClaimBonusModal from '../../../../pages/Rewards/components/Bonuses/ClaimBonusModal';
import { claimBonusStart } from '../../../../redux-saga/bonus/bonus.redux';

const RewardDropdown = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const [selectedBonus, setSelectedBonus] = useState(null);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const dispatch = useDispatch();

  const { userBonusLoading, userBonuses, userBonusError, claimLoading, claimingBonus, fetchBonuses } =
    useRewardDropdown();

  const isLoggedIn = useSelector((state) => state.auth?.isLoggedIn);
  useEffect(() => {
    if (isLoggedIn) fetchBonuses();
  }, [isLoggedIn]);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    // Fetch bonuses every time dropdown opens
    fetchBonuses();
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getIconComponent = (iconType) => {
    switch (iconType) {
      case 'instant':
        return <RewardInstantIcon />;
      case 'daily':
        return <RewardDailyIcon />;
      case 'weekly':
        return <RewardWeeklyIcon />;
      case 'monthly':
        return <RewardMonthlyIcon />;
      default:
        return <RewardDailyIcon />;
    }
  };

  const formatAmount = (amount) => {
    if (!amount || amount === 0) return '0.00';
    return Number(amount).toFixed(2);
  };

  const isBonusClaimable = (bonus) => bonus.isFromAPI && bonus.status === 'active' && bonus.amount > 0;
  // const isCurrentlyClaimingBonus = (bonusId) => claimLoading && claimingBonus === bonusId;

  const isCurrentlyClaimingBonus = (bonusId) => {
    if (!claimLoading || !Array.isArray(claimingBonus)) return false;
    const bonusIds = String(bonusId)
      .split(',')
      .map((id) => Number(id.trim()))
      .filter((id) => !Number.isNaN(id));

    // Return true if *any* of these IDs are currently being claimed
    return bonusIds.some((id) => claimingBonus.includes(id));
  };
  const handleViewAllRewards = () => {
    handleClose();
    navigate('/rewards');
  };
  const handleLeaderboardClick = () => {
    handleClose();
    navigate('/leaderboard');
  };
  const claimableCount =
    userBonuses && Array.isArray(userBonuses)
      ? userBonuses.filter((bonus) => bonus.isFromAPI && bonus.status === 'active' && bonus.amount > 0).length
      : 0;

  return (
    <Box className="rewards-dropdown-box">
      <CustomTooltip placement="bottom" title={t('rewards')}>
        <Badge
          badgeContent={claimableCount}
          color="error"
          invisible={!claimableCount}
          max={10}
          overlap="circular"
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          sx={{
            '& .MuiBadge-badge': {
              transform: 'translate(8px, -6px)',
              minWidth: 18,
              height: 18,
              fontSize: '10px',
              lineHeight: 1,
              padding: '0 6px',
            },
          }}
        >
          <CustomButtonIcon onClick={handleClick} sx={{ minWidth: 'auto', padding: '6px' }}>
            <GiftBoxIcon />
          </CustomButtonIcon>
        </Badge>
      </CustomTooltip>

      <CustomMenu
        id="common-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        classCustomMenu="rewards-dropdown-menu"
      >
        <MenuItem onClick={handleLeaderboardClick}>
          {/* <RaceSection /> */}
          <RaceSection customText={t('xpLeaderboard')} buttonText={t('live')} />
        </MenuItem>

        {userBonusLoading ? (
          <MenuItem>
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100px" width="100%">
              <CircularProgress size={24} />
            </Box>
          </MenuItem>
        ) : userBonusError ? (
          <MenuItem>
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100px" width="100%">
              <Typography variant="body2" color="error">
                {t('failedToLoadBonuses')}
              </Typography>
            </Box>
          </MenuItem>
        ) : userBonuses.length === 0 ? (
          <MenuItem>
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100px" width="100%">
              <Typography variant="body2">{t('noBonusesAvailable')}</Typography>
            </Box>
          </MenuItem>
        ) : (
          userBonuses.map((bonus) => (
            <MenuItem
              onClick={bonus.isFromAPI ? handleClose : undefined}
              key={bonus.id}
              sx={{
                opacity: !bonus.isFromAPI ? 0.6 : 1,
                pointerEvents: !bonus.isFromAPI ? 'none' : 'auto',
              }}
            >
              <Box
                className="rewards-box"
                style={{ display: 'flex', alignItems: 'center', width: '100%', minHeight: '50px' }}
              >
                <Box className="icon-box" style={{ flexShrink: 0, marginRight: '8px' }}>
                  {getIconComponent(bonus.iconType)}
                </Box>
                <Box className="text-box" style={{ flex: 1, marginRight: '8px', minWidth: 0 }}>
                  {bonus.titleText && (
                    <Typography
                      variant="h6"
                      className="title-text"
                      style={{
                        fontWeight: 700,
                        wordWrap: 'break-word',
                        overflowWrap: 'anywhere',
                        hyphens: 'auto',
                        lineHeight: 1.2,
                        fontSize: '14px',
                        maxWidth: '180px',
                        wordBreak: 'break-word',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {t(bonus.titleText)}
                    </Typography>
                  )}
                  {bonus.paraText && (
                    <Typography
                      variant="body2"
                      className="subtitle-text"
                      style={{
                        fontWeight: 500,
                        wordWrap: 'break-word',
                        overflowWrap: 'anywhere',
                        lineHeight: 1.2,
                        fontSize: '12px',
                        maxWidth: '180px',
                        wordBreak: 'break-word',
                        marginTop: '2px',
                      }}
                    >
                      {t(bonus.paraText)}
                    </Typography>
                  )}
                </Box>
                <Box className="btn-box" style={{ flexShrink: 0, alignSelf: 'center' }}>
                  <CustomButton
                    buttonType="primary"
                    size="small"
                    disabled={!isBonusClaimable(bonus) || isCurrentlyClaimingBonus(bonus.id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (bonus.isFromAPI && isBonusClaimable(bonus)) {
                        setSelectedBonus(bonus);
                        setClaimModalOpen(true);
                        handleClose();
                      }
                    }}
                    endIcon={isCurrentlyClaimingBonus(bonus.id) ? <CircularProgress size={14} /> : null}
                    style={{
                      fontSize: '11px',
                      padding: '6px 10px',
                      minWidth: '70px',
                      height: '30px',
                    }}
                  >
                    {isCurrentlyClaimingBonus(bonus.id)
                      ? t('claiming')
                      : bonus.isFromAPI && bonus.amount > 0
                        ? `$${formatAmount(bonus.amount)}`
                        : t('claim')}
                  </CustomButton>
                </Box>
              </Box>
            </MenuItem>
          ))
        )}

        <Box className="bottom-btn-box">
          <CustomButton buttonType="tertiary" fullWidth onClick={handleViewAllRewards}>
            {t('viewAllRewards')}
          </CustomButton>
        </Box>
      </CustomMenu>

      <ClaimBonusModal
        open={claimModalOpen}
        bonus={selectedBonus}
        onClose={() => setClaimModalOpen(false)}
        onConfirm={(payload) => {
          dispatch(claimBonusStart(payload));
          setClaimModalOpen(false);
        }}
        isSubmitting={claimLoading}
        isBonusClaiming={claimLoading}
        t={t}
      />
    </Box>
  );
};

export default RewardDropdown;
