import React from 'react';
import { Box, Divider } from '@mui/material';
import DividerLogoWrapper from './style';

const DividerLogo = () => {
  console.log();

  return (
    <DividerLogoWrapper className="divider-logo-wrapper">
      <Divider />
      <Box className="logo-img-box">
        <img src="../../../../public/assets/images/stock-images/brand-logo-white.webp" alt="Brand Logo" />
      </Box>
      <Divider />
    </DividerLogoWrapper>
  );
};

export default DividerLogo;
