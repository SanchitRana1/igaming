import React from 'react';
// import { Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import Tip from './sub-components/Tip';
import Verification from './sub-components/Verification';
import { TipTabContentWrapper } from './style';

const TipTabContent = () => {
  console.log();

  const { userData } = useSelector((state) => state.profile);
  const { isProfileComplete, emailVerified } = userData;
  return (
    <TipTabContentWrapper className="tip-tab-content-wrapper">
      {/* <Typography variant="h6" sx={{ textAlign: "center", padding: "1.5rem 0" }}>Coming Soon</Typography> */}
      {/* put changes here */}
      {(userData && !isProfileComplete) || !emailVerified ? (
        <Verification userData={userData} isProfileComplete={isProfileComplete} emailVerified={emailVerified} />
      ) : (
        <Tip />
      )}
    </TipTabContentWrapper>
  );
};

export default TipTabContent;
