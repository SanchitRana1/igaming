// /* eslint-disable no-unused-vars */
import React from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import RewardsBanner from './components/RewardsBanner';
import Bonuses from './components/Bonuses';
import DailyRewards from './components/DailyRewards';
import VIPBonus from './components/VIPBonus';
import RedeemCode from './components/RedeemCode';
import ClaimedRewards from './components/ClaimedRewards';
import useReward from './hooks/useRewardsHooks';
import TrophyIcon from '../../assets/icons/Trophy';
import RewardsWrapper from './style';
import ClaimBonusModal from './components/Bonuses/sub-components/ClaimBonusModal';

const RewardsPage = () => {
  const { t } = useTranslation();
  const {
    // allVipRanks,
    vipUser,
    vipUserLoading,
    claimedRewards,
    isClaimRewardsLoading,

    claimModalOpen,
    selectedBonus,
    claimLoading,

    handleOpenClaimModal,
    handleCloseClaimModal,
    handleConfirmClaim,
  } = useReward();
  return (
    <RewardsWrapper className="rewards-wrapper">
      <Box className="rewards-page-wrap">
        <Box className="rewards-section">
          <Box className="rewards-wrap">
            <CustomSectionHeading headingIcon={<TrophyIcon />} headingText={t('rewards')} />

            <RewardsBanner />
            <DailyRewards />
            <RedeemCode />
            <Bonuses onClaimClick={handleOpenClaimModal} />
            <VIPBonus vipUser={vipUser} vipUserLoading={vipUserLoading} />
            <ClaimedRewards claimedRewards={claimedRewards} isClaimRewardsLoading={isClaimRewardsLoading} />
            <ClaimBonusModal
              open={claimModalOpen}
              bonus={selectedBonus}
              onClose={handleCloseClaimModal}
              onConfirm={handleConfirmClaim}
              isBonusClaiming={claimLoading}
              t={t}
            />
          </Box>
        </Box>
      </Box>
    </RewardsWrapper>
  );
};
export default RewardsPage;
