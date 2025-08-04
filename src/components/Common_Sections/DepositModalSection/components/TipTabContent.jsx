import React from 'react';
// import { Typography } from '@mui/material';
// import Tip from './sub-components/Tip';
import Verification from './sub-components/Verification';
import { TipTabContentWrapper } from './style';

const TipTabContent = () => {
  console.log();

  return (
    <TipTabContentWrapper className="tip-tab-content-wrapper">
      {/* <Typography variant="h6" sx={{ textAlign: "center", padding: "1.5rem 0" }}>Coming Soon</Typography> */}
      {/* <Tip /> */}
      <Verification />
    </TipTabContentWrapper>
  );
};

export default TipTabContent;
