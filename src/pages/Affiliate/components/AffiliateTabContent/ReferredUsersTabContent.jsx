import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AffiliateTabContentWrapper from './style';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import { fetchReferredUsersStart } from '../../../../redux-saga/affiliate/affiliate.redux';

const ReferredUsersTabContent = ({ columns, data }) => {
  const dispatch = useDispatch();
  const { fetchReferredUsersLoading } = useSelector((state) => state.affiliate);
  const { isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchReferredUsersStart());
    }
  }, [dispatch, isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box>
          <Typography>Please log in to view your referred users.</Typography>
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (fetchReferredUsersLoading) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box>
          <Typography>Loading referred users...</Typography>
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (!data || data.length === 0) {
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
      <CustomTable stickyHeader columns={columns} data={data} loading={fetchReferredUsersLoading} />
    </AffiliateTabContentWrapper>
  );
};

export default ReferredUsersTabContent;
