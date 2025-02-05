import React from 'react';
import { Box } from '@mui/material';
import ProviderCardWrapper from './style';

const CustomProviderCard = ({ providerImgSrc }) => {
  console.log();

  return (
    <ProviderCardWrapper className="provider-card">
      <Box className="provider-img-box">
        <img src={providerImgSrc} alt='Game' />
      </Box>
    </ProviderCardWrapper>
  );
};

export default CustomProviderCard;
