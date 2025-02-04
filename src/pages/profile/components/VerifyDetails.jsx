import React, { useEffect } from 'react';
import '../ProfileSectionStyle.scss';
import { Grid, Stack, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
// import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
// import DocumentUpload from '../../../components/Common_UI/DocumentUpload/DocumentUpload';
import { getKycDataStart, getKycURLStart } from '../../../redux-saga/kyc/kyc.redux';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';
import { KYC_STATUS } from '../../../constants';

const VerifyDetails = () => {
  const dispatch = useDispatch();
  const { kycCompleted, loading, kycData } = useSelector((state) => state.kyc);
  const showVerifyButton = kycData.kycStatus === '0' || kycData.kycStatus === '3' || kycData.kycStatus === '4';

  useEffect(() => {
    if (!kycCompleted || kycCompleted === -1) {
      dispatch(getKycDataStart());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  const handleKycVerification = () => {
    if (showVerifyButton) {
      dispatch(getKycURLStart());
    }
  };

  return (
    <Stack spacing={2.5}>
      <AccountContentCard
        title="Upload identification"
        subheader="Please upload your identification. This step will unlock more capabilities such as higher betting limits and enhanced account security."
        // cardActions={<CustomButton buttonType="primary">Submit</CustomButton>}
      >
        <Grid container spacing={1.5}>
          {/* <Grid item md={12} xs={12}>
            <CustomTextField
              inputType="selectField"
              value={selectedValue}
              defaultValue={selectedValue[0]}
              onChange={handleSelectChange}
              options={verifyOptions}
              inputLabel="Document Type"
            />
          </Grid> */}

          <Grid item lg={12} sm={12}>
            <Typography className="kyc-message" variant="h5">
              <b>KYC : </b>
              {KYC_STATUS?.[kycData.kycStatus] || ''}
            </Typography>
          </Grid>
          {kycData.reason ? (
            <Grid item lg={12} sm={12}>
              <Typography className="kyc-message" variant="h6">
                <b>Reason: </b>
                {kycData.reason || ''}
              </Typography>
            </Grid>
          ) : null}
          <Grid item lg={12} sm={12}>
            {showVerifyButton ? (
              <CustomButton disabled={loading} onClick={handleKycVerification} buttonType="primary">
                Click Here to Complete KYC
              </CustomButton>
            ) : null}
          </Grid>
          {loading ? (
            <Grid item lg={12} sm={12} justifyContent="center" textAlign="center">
              <ThreeDotLoader />
            </Grid>
          ) : null}
          {/* <Grid item md={6} xs={12}>
            <DocumentUpload inputLabel="Back Side" btnText="Upload back side" />
          </Grid> */}
        </Grid>
      </AccountContentCard>
    </Stack>
  );
};

export default VerifyDetails;
