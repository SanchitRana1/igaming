import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import { fetchReferredUsersStart } from '../../../../redux-saga/affiliate/affiliate.redux';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import AffiliateTabContentWrapper from './style';

const ReferredUsersTabContent = ({ columns }) => {
  const dispatch = useDispatch();
  const { referredUsers, fetchReferredUsersLoading } = useSelector((state) => state.affiliate);

  useEffect(() => {
    dispatch(fetchReferredUsersStart());
  }, [dispatch]);

  const referredUsersArray = Array.isArray(referredUsers) ? referredUsers : [];
  if (fetchReferredUsersLoading) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box>
          <Typography>Please log in to view your referred users.</Typography>
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (referredUsersArray.length === 0) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box sx={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}>
          <ThreeDotLoader size={32} />
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (!referredUsersArray || referredUsersArray.length === 0) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <DataNotFound label="No referred users found." />
      </AffiliateTabContentWrapper>
    );
  }

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <CustomTable stickyHeader columns={columns} data={referredUsersArray} loading={fetchReferredUsersLoading} />
    </AffiliateTabContentWrapper>
  );
};

export default ReferredUsersTabContent;
