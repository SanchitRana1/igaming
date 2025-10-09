import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import { fetchReferredUsersStart } from '../../../../redux-saga/affiliate/affiliate.redux';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import AffiliateTabContentWrapper from './style';

const ReferredUsersTabContent = ({ columns, data }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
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
          <Typography>{t('pleaseLogInToViewReferredUsers')}</Typography>
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (fetchReferredUsersLoading) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box sx={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}>
          <ThreeDotLoader size={32} />
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (!data || data.length === 0) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <DataNotFound label={t('noReferredUsersFound')} />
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
