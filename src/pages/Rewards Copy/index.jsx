/* eslint-disable computed-property-spacing */
/* eslint-disable no-unused-vars */
/* eslint-disable array-bracket-spacing */
import React, { useEffect, useMemo } from 'react';
import { Box, useTheme } from '@mui/material';

import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import RewardsWrapper from './style';
import { getTiersStart, getUserTierReportStart } from '../../redux-saga/rewards/rewards.redux';
import TierRewardsTable from './TierRewardsTable';
import TierProgressBar from './TierProgressBar';
import ClaimSection from './ClaimSection';
import UserBonusSection from './UserBonusSection';
import UserTotalRewards from './UserTotalRewards';
import UserTierRank from './UserTierRank';
import { transformTierArray } from './helper';

dayjs.extend(utc);

const Rewards = () => {
  const dispatch = useDispatch();
  const { loading, tiers, userReport, userReportloading } = useSelector((state) => state?.rewards);
  const transformedTiers = useMemo(() => (tiers && tiers?.length ? transformTierArray(tiers) : []), [tiers]);
  const startOfWeek = dayjs().utc().startOf('week').format('YYYY-MM-DD');
  const endOfWeek = dayjs().utc().endOf('week').format('YYYY-MM-DD');
  const startOfMonth = dayjs().utc().startOf('month').format('YYYY-MM-DD');
  const endOfMonth = dayjs().utc().endOf('month').format('YYYY-MM-DD');
  const currentDate = dayjs().utc().format('YYYY-MM-DD');

  useEffect(() => {
    dispatch(getTiersStart());
    dispatch(getUserTierReportStart({ currentDate, startOfWeek, endOfWeek, startOfMonth, endOfMonth }));
  }, [dispatch, currentDate, startOfWeek, endOfWeek, startOfMonth, endOfMonth]);

  return (
    <RewardsWrapper>
      <Box className="rewards-wrap">
        <TierProgressBar transformedTiers={transformedTiers} userTierInfo={userReport?.rewardPointsData} />

        <Box className="rewards-grid-wrap">
          <UserTierRank
            userTierInfo={userReport?.rewardPointsData}
            tiers={tiers}
            userReportloading={userReportloading}
          />
          <UserTotalRewards report={userReport?.totalPointsReports[0]} userReportloading={userReportloading} />
          <UserBonusSection />
          <ClaimSection />
        </Box>

        <Box className="rewards-table-wrap">
          <TierRewardsTable transformedTiers={transformedTiers} loading={loading} />
        </Box>
      </Box>
    </RewardsWrapper>
  );
};

export default Rewards;
