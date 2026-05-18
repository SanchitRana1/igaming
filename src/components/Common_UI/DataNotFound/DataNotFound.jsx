import React from 'react';
import { Box, Typography } from '@mui/material';
import Lottie from 'lottie-react';
import dataNotFoundAnimation from '../../../../public/assets/images/json-animation/data-not-found.json';
import DataNotFoundWrapper from './style';

const DataNotFound = ({ label, sx }) => {
  console.log();

  return (
    <DataNotFoundWrapper className="data-not-found-wrapper" sx={sx}>
      <Box className="lottie-box">
        <Lottie animationData={dataNotFoundAnimation} loop />
      </Box>

      <Typography variant="h6">{label}</Typography>
    </DataNotFoundWrapper>
  );
};

export default DataNotFound;
