import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { ArrowRightIcon } from '@mui/x-date-pickers';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import RewardInstantIcon from '../../../../assets/icons/Reward-Instant';
import RewardDailyIcon from '../../../../assets/icons/Reward-Daily';
import RewardWeeklyIcon from '../../../../assets/icons/Reward-Weekly';
import RewardMonthlyIcon from '../../../../assets/icons/Reward-Monthly';
import InfoIcon from '../../../../assets/icons/Info';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
import BonusesWrapper from './style';
import useBonuses from './hooks/useBonuses';

const Bonuses = () => {
  const { userBonusLoading, userBonuses, userBonusError, claimLoading, claimingBonus, handleClaimBonus } = useBonuses();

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

  const getButtonText = (bonus) => {
    if (bonus.amount > 0) {
      return `Claim ${formatAmount(bonus.amount)}`;
    }
    return 'Claim Bonus';
  };

  const isBonusClaimable = (bonus) => bonus.status === 'active' && bonus.amount > 0;

  const isCurrentlyClaimingBonus = (bonusId) => claimLoading && claimingBonus === bonusId;

  if (userBonusLoading) {
    return (
      <BonusesWrapper className="bonuses-wrapper">
        <Box className="bonuses-section">
          <Box className="bonuses-wrap">
            <Box className="bonuses-box">
              <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="Bonuses" />
              <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <CircularProgress />
              </Box>
            </Box>
          </Box>
        </Box>
      </BonusesWrapper>
    );
  }

  if (userBonusError) {
    return (
      <BonusesWrapper className="bonuses-wrapper">
        <Box className="bonuses-section">
          <Box className="bonuses-wrap">
            <Box className="bonuses-box">
              <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="Bonuses" />
              <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <Typography variant="body1" color="error">
                  Failed to load bonuses. Please try again.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </BonusesWrapper>
    );
  }

  return (
    <BonusesWrapper className="bonuses-wrapper">
      <Box className="bonuses-section">
        <Box className="bonuses-wrap">
          <Box className="bonuses-box">
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="Bonuses" />

            <Box className="bonuses-grid">
              {userBonuses.map((bonus) => (
                <Box key={bonus.id} className="bonus-card">
                  <Box className="text-box">
                    <Typography variant="h6" className="title-text">
                      {bonus.titleText}
                      <CustomTooltip title={bonus.paraText}>
                        <Box className="info-icon-box">
                          <InfoIcon className="info-icon" />
                        </Box>
                      </CustomTooltip>
                    </Typography>
                    {/* <Typography variant="body1" className="para-text">
                      {paraText}
                    </Typography> */}
                  </Box>
                  <Box className="img-box">{getIconComponent(bonus.iconType)}</Box>
                  <Box className="btn-box">
                    <CustomButton
                      buttonType="primary"
                      endIcon={isCurrentlyClaimingBonus(bonus.id) ? <CircularProgress size={16} /> : <ArrowRightIcon />}
                      disabled={!isBonusClaimable(bonus) || isCurrentlyClaimingBonus(bonus.id)}
                      onClick={() => handleClaimBonus(bonus.id, bonus.amount)}
                    >
                      {isCurrentlyClaimingBonus(bonus.id) ? 'Claiming...' : getButtonText(bonus)}
                    </CustomButton>
                  </Box>
                </Box>
              ))}
            </Box>

            {userBonuses.length === 0 && !userBonusLoading && (
              <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <Typography variant="body1">No bonuses available at the moment.</Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </BonusesWrapper>
  );
};

export default Bonuses;
