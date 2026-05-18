import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import ProviderCardWrapper from './style';

const CustomProviderCard = (props) => {
  const { providerImgSrc, providerName, providerId } = props;
  const navigate = useNavigate();

  const onClickLogo = () => {
    // Special case for betski
    if (providerName.includes('betski')) {
      navigate(`/casino/view-all/53`);
      return;
    }

    navigate(`/casino/providers/${providerName}/${providerId}`);
  };
  return (
    <ProviderCardWrapper className="provider-card">
      <Box className="provider-img-box" onClick={onClickLogo}>
        <img src={providerImgSrc} alt="Game" />
      </Box>
    </ProviderCardWrapper>
  );
};

export default CustomProviderCard;
