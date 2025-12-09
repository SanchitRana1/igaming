import React, { useState } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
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
// import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import useBonuses from './hooks/useBonuses';
import BonusesWrapper from './style';
import ClaimBonusModal from './ClaimBonusModal';

const Bonuses = () => {
  const { t } = useTranslation();
  const { userBonusLoading, userBonuses, userBonusError, claimLoading, claimingBonus, handleClaimBonus } = useBonuses();

  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [selectedBonus, setSelectedBonus] = useState(null);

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
    if (bonus.amount > 0 && bonus.isFromAPI) {
      return `${t('claim')} $${formatAmount(bonus.amount)}`;
    }
    return t('claimNow');
  };

  const isBonusClaimable = (bonus) => bonus.isFromAPI && bonus.status === 'active' && bonus.amount > 0;

  // const isCurrentlyClaimingBonus = (bonusId) =>{
  //   console.log({claimLoading,claimingBonus, bonusId})
  //  return claimLoading && Array.isArray(claimingBonus) && claimingBonus.includes(Number(bonusId));
  // }

  const isCurrentlyClaimingBonus = (bonusId) => {
    if (!claimLoading || !Array.isArray(claimingBonus)) return false;
    const bonusIds = String(bonusId)
      .split(',')
      .map((id) => Number(id.trim()))
      .filter((id) => !Number.isNaN(id));
    return bonusIds.some((id) => claimingBonus.includes(id));
  };

  const handleOpenClaimModal = (bonus) => {
    setSelectedBonus(bonus);
    setIsClaimModalOpen(true);
  };

  const handleCloseClaimModal = () => {
    setIsClaimModalOpen(false);
    setSelectedBonus(null);
  };

  if (userBonusError) {
    return (
      <BonusesWrapper className="bonuses-wrapper">
        <Box className="bonuses-section">
          <Box className="bonuses-wrap">
            <Box className="bonuses-box">
              <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText={t('bonuses')} />
              <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <Typography variant="body1" color="error">
                  {t('failedToLoadBonuses')}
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
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText={t('bonuses')} />

            <Box className="bonuses-grid">
              {userBonuses.map((bonus) => (
                <Box
                  key={bonus.id}
                  className={`bonus-card ${!bonus.isFromAPI ? 'disabled' : ''}`}
                  sx={{
                    opacity: !bonus.isFromAPI ? 0.6 : 1,
                  }}
                >
                  <Box className="text-box">
                    <Typography variant="h6" className="title-text">
                      {bonus.titleText}
                      <CustomTooltip title={bonus.paraText || t('bonusNotAvailable')}>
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
                      endIcon={
                        isCurrentlyClaimingBonus(bonus.id) ? (
                          <CircularProgress size={16} color="tertiary" />
                        ) : (
                          <ArrowRightIcon />
                        )
                      }
                      disabled={!isBonusClaimable(bonus) || isCurrentlyClaimingBonus(bonus.id)}
                      onClick={() => handleOpenClaimModal(bonus)}
                    >
                      {userBonusLoading ? (
                        <CircularProgress size={16} />
                      ) : isCurrentlyClaimingBonus(bonus.id) ? (
                        t('claiming')
                      ) : (
                        getButtonText(bonus)
                      )}
                      {/* {} */}
                    </CustomButton>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* {userBonuses.filter(bonus => bonus.isFromAPI).length === 0 && !userBonusLoading && (
              <DataNotFound label="No active bonuses available at the moment." />
            )} */}
          </Box>
        </Box>
      </Box>

      <ClaimBonusModal
        open={isClaimModalOpen}
        bonus={selectedBonus}
        onClose={handleCloseClaimModal}
        onConfirm={({ amountOverride, currencyCode }) => {
          if (!selectedBonus) return;
          handleClaimBonus({ bonus: selectedBonus, amountOverride, currencyCode });
          handleCloseClaimModal();
        }}
        isSubmitting={claimLoading}
        isBonusClaiming={isCurrentlyClaimingBonus(selectedBonus?.id)}
        t={t}
      />
    </BonusesWrapper>
  );
};

export default Bonuses;
