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

const dailyCalendarBonus = {
  id: '813',
  titleText: 'Weekly Bonus',
  paraText: 'Enjoy consistent returns on your gameplay with weekly cashback rewards.',
  iconType: 'weekly',
  amount: 1,
  status: 'active',
  type: 'weekly',
  createdAt: '2026-02-07T00:00:00.000Z',
  updatedAt: '2026-03-27T13:20:48.189Z',
  isFromAPI: true,
};

const RewardsPage = () => {
  const { t } = useTranslation();
  const {
    // allVipRanks,
    vipUser,
    vipUserLoading,
    claimedRewards,
    isClaimRewardsLoading,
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
            <Bonuses />
            <VIPBonus vipUser={vipUser} vipUserLoading={vipUserLoading} />
            <ClaimedRewards claimedRewards={claimedRewards} isClaimRewardsLoading={isClaimRewardsLoading} />
          </Box>
        </Box>
      </Box>

      <ClaimBonusModal open bonus={dailyCalendarBonus} t={t} />
    </RewardsWrapper>
  );
};
export default RewardsPage;
