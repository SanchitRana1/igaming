/* eslint-disable no-unused-vars */
/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useEffect, useState } from 'react';
import { Box, Skeleton, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
// import { CustomPrimaryButton } from '../../components/common-ui/CustomButtons/CustomButton';
import notify from '../../../helpers/notify.helpers';
import ClaimForm from '../../ClaimForm';
// import CustomDialog from '../../components/common-ui/CustomDialog/CustomDialog';
import { claimEarningsStart, getUserRefferalReportStart } from '../../../redux-saga/affiliate/affiliate.redux';
import useTableData from './useTableData';
// import { SubmitLoaderWrapper } from '../Account/Transactions/style';
import { formatCurrency } from '../../../helpers/helper';

const ClaimBox = () => {
  const { referralReport, claimSuccess, fetchReferralReportLoading, claimLoading } = useTableData();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [openClaimForm, setOpenClaimForm] = useState(false);
  const unclaimedEarnings = referralReport?.unClaimedEarnings
    ? formatCurrency(referralReport?.unClaimedEarnings)
    : '0.00';
  const totalEarnings = referralReport?.totalEarning ? formatCurrency(referralReport?.totalEarning) : '0.00';

  const handleClaim = () => {
    if (unclaimedEarnings === '0.00' || Number(unclaimedEarnings) === 0) {
      notify('ERROR', 'You do not have sufficient earnings to claim');
    } else {
      // dispatch(claimEarningsStart({ claimedAmount: unclaimedEarnings }));
      setOpenClaimForm(true);
    }
  };

  useEffect(() => {
    if (claimSuccess) {
      // dispatch(getUserRefferalReportStart());
      setOpenClaimForm(false);
    }
  }, [claimSuccess, dispatch]);
  return (
    <>
      <Box className="claim-wrap">
        <Box className="claim-box">
          <Box className="text-box">
            <Typography variant="subtitle1" className="title-text">
              {t('AFFILIATE.REFFERED_USER')}
            </Typography>
            {fetchReferralReportLoading ? (
              <Typography variant="subtitle1" className="text">
                <Skeleton variant="rectangular" animation="wave" />
              </Typography>
            ) : (
              <Typography variant="subtitle1" className="text">
                {referralReport?.totalReferedUser || 0}
              </Typography>
            )}
          </Box>
          <Box className="text-box">
            <Typography variant="subtitle1" className="title-text">
              {t('AFFILIATE.TOTLA_EARNINGS')}
            </Typography>
            {fetchReferralReportLoading ? (
              <Typography variant="subtitle1" className="text">
                <Skeleton variant="rectangular" animation="wave" />
              </Typography>
            ) : (
              <Typography variant="subtitle1" className="text">
                ${totalEarnings}
              </Typography>
            )}
          </Box>
          <Box className="text-box">
            <Typography variant="subtitle1" className="title-text">
              {t('AFFILIATE.UNCLAIMED_EARNINGS')}
            </Typography>
            {fetchReferralReportLoading ? (
              <Typography variant="subtitle1" className="text">
                <Skeleton variant="rectangular" animation="wave" />
              </Typography>
            ) : (
              <Typography variant="subtitle1" className="text">
                ${unclaimedEarnings}
              </Typography>
            )}
          </Box>
          {/* <CustomPrimaryButton disabled={claimLoading} fullWidth onClick={() => handleClaim()}>
            {claimLoading ? <SubmitLoaderWrapper /> : t('COMMON.CLAIM')}
          </CustomPrimaryButton> */}
        </Box>
      </Box>
      {/* <CustomDialog
        dialogOpen={openClaimForm}
        handleDialogClose={(event, reason) => {
          if (reason === 'backdropClick') {
            return;
          }
          setOpenClaimForm(false);
        }}
        aria-labelledby="customized-dialog-title"
      >
        <ClaimForm bonusData={{ claimedAmount: unclaimedEarnings }} from="affilaite" />
      </CustomDialog> */}
    </>
  );
};

export default ClaimBox;
