/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React from 'react';
import { Box, Pagination, Paper, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import NoDataFound from '../../../../components/common-ui/NoDataFound';
import CustomTableWrapper from '../../../../components/common-ui/CustomTable/style';
import TransactionLoader from '../../../../components/UI-kit/TransactionLoader';
import { ProfileWrapper } from '../../style';
import { ActivityWrapper } from '../style';
import useBonus from './useBonus';
import BonusTable from './BonusTable';

const Bonuses = () => {
  const { t } = useTranslation();
  const { bonuses, pageCount, loading, page, handlePageChange, handleBonusClaim, claimingBonus } = useBonus();

  return (
    <ProfileWrapper>
      <ActivityWrapper>
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            Bonus Details
          </Typography>
        </Box>

        <CustomTableWrapper component={Paper}>
          {loading ? (
            <TransactionLoader />
          ) : bonuses?.length ? (
            <BonusTable
              bonuses={bonuses}
              t={t}
              // claimSuccess={claimSuccess}
              // fetchBonuses={fetchBonuses}
              handleBonusClaim={handleBonusClaim}
              claimingBonus={claimingBonus}
            />
          ) : (
            <NoDataFound tKey="TRANSACTION.BONUS_NOT_FOUND" />
          )}
          <Box justifyContent="center" alignItems="center" textAlign="center">
            <Pagination
              disabled={loading || !bonuses?.length}
              count={pageCount}
              color="primary"
              page={page}
              onChange={handlePageChange}
            />
          </Box>
        </CustomTableWrapper>
      </ActivityWrapper>
    </ProfileWrapper>
  );
};

export default Bonuses;
