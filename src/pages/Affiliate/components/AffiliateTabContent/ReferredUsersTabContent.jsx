import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AffiliateTabContentWrapper from './style';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import { fetchReferredUsersStart } from '../../../../redux-saga/affiliate/affiliate.redux';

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
          <Typography>Loading referred users...</Typography>
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (referredUsersArray.length === 0) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box>
          <Typography>No referred users found.</Typography>
        </Box>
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
