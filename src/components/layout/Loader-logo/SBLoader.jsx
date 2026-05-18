import React from 'react';
import { Box } from '@mui/material';
import loaderImage from '@assets/images/Betski.gif';
import LoaderContainer from './style';

const SBLoader = () => (
  <LoaderContainer>
    <Box className="loader-parent-SB">
      <img className="loader-img" src={loaderImage} alt="Loading..." />
    </Box>
  </LoaderContainer>
);

export default SBLoader;
