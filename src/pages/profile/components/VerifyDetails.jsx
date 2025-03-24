import React, { useEffect } from 'react';
import { Grid, Stack, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
// import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
// import DocumentUpload from '../../../components/Common_UI/DocumentUpload/DocumentUpload';
import { getKycDataStart, getKycURLStart } from '@reduxSaga/kyc/kyc.redux';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { KYC_STATUS } from '@utils/constants';
import { useTranslation } from 'react-i18next';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const VerifyDetails = ({ handleTabChange }) => {
  const dispatch = useDispatch();
  const { loading, kycData } = useSelector((state) => state.kyc);
  const showVerifyButton = kycData.kycStatus === '0' || kycData.kycStatus === '3' || kycData.kycStatus === '4';
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(getKycDataStart());
  }, [dispatch]);

  const handleKycVerification = () => {
    if (isLoggedIn && !userData?.isProfileComplete) {
      openErrorToaster({ message: t('completeProfile') });
      handleTabChange('test', 0);
      return;
    }
    if (showVerifyButton) {
      dispatch(getKycURLStart({ dispatch }));
    }
  };

  return (
    <Stack spacing={{ us: 1, lg: 1.75, xl: 2.5 }}>
      <AccountContentCard
        title="Upload identification"
        subheader="Please upload your identification. This step will unlock more capabilities such as higher betting limits and enhanced account security."
        // cardActions={<CustomButton buttonType="primary">Submit</CustomButton>}
      >
        <Grid container spacing={1.5}>
          {/* <Grid item md={12} us={12}>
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
            <Typography variant="h5" className="kyc-message-text">
              <Typography component="strong">KYC : </Typography>
              <Typography component="span" className="status-text">
                {KYC_STATUS?.[kycData.kycStatus] || ''}
              </Typography>
            </Typography>
          </Grid>

          {kycData.reason ? (
            <Grid item lg={12} sm={12}>
              <Typography variant="h5" className="kyc-message-text">
                <Typography component="strong">Reason : </Typography>
                <Typography component="span">{kycData.reason || ''}</Typography>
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

          {/* <Grid item md={6} us={12}>
            <DocumentUpload inputLabel="Back Side" btnText="Upload back side" />
          </Grid> */}
        </Grid>
      </AccountContentCard>
    </Stack>
  );
};

export default VerifyDetails;
