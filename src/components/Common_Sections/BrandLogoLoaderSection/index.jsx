import React from 'react';
import { Box } from '@mui/material';
// import Lottie from "lottie-react";
// import brandLogoAnimation from "../../../assets/json/groovyWalk.json";
import BrandLogoLoaderWrapper from './style';

const BrandLogoLoaderSection = ({ className }) => {
  console.log();

  return (
    <BrandLogoLoaderWrapper className={`brand-logo-loader-wrapper ${className}`}>
      <Box className="bets-table-section">
        <Box className="bets-table-wrap">
          <Box className="bets-table-box">
            {/* <Lottie animationData={brandLogoAnimation} loop={true} /> */}
            <img src="/assets/images/gif/betski-loader.gif" alt="Loader" className="brand-logo-loader" />
          </Box>
        </Box>
      </Box>
    </BrandLogoLoaderWrapper>
  );
};

export default BrandLogoLoaderSection;
