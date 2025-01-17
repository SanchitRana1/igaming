import React from 'react';
import { Box } from '@mui/material';
import CustomLoaderWrapper from './style';

const CustomLoader = () => (
  <CustomLoaderWrapper>
    <Box className="loader-box">
      <Box className="loader" />
    </Box>
  </CustomLoaderWrapper>
);

export default CustomLoader;
