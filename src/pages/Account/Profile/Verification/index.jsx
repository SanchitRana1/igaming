import React, { useCallback, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { ProfileWrapper } from '../../style';
import { VerificationWrapper } from '../style';
import Level1 from './Level1';
import Level2And3 from './Level2And3';
import CheckInModalWrapper from './CheckInModalWrapper';
import { toggleCheckIn, getKycDataStart } from '../../../../redux-saga/kyc/kyc.redux';
import Level4 from './Level4';
import Level5 from './Level5';
import Steps from './Steps';

const Verification = () => {
  const dispatch = useDispatch();
  const toggleCheckInModal = useCallback(
    (level, levelRef = null) => {
      if (levelRef) {
        levelRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      dispatch(toggleCheckIn({ level }));
    },
    [ dispatch ]
  );

  useEffect(() => {
    dispatch(getKycDataStart({ fetchKycStatus: true }));
  }, [ dispatch ]);

  return (
    <ProfileWrapper>
      <VerificationWrapper>
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            Account Verification
          </Typography>
          <Steps />
        </Box>

        <Level1 />
        <Level2And3 toggleCheckInModal={toggleCheckInModal} />
        <Level4 toggleCheckInModal={toggleCheckInModal} />
        <Level5 toggleCheckInModal={toggleCheckInModal} />

        <Typography variant="subtitle1" className="footer-text">
          Questions? <Typography variant="body1">Contact Support</Typography>
        </Typography>
      </VerificationWrapper>
      <CheckInModalWrapper toggleCheckInModal={toggleCheckInModal} />
    </ProfileWrapper>
  );
};

export default Verification;
