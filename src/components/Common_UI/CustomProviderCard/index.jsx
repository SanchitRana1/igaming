import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import ProviderCardWrapper from './style';

const CustomProviderCard = (props) => {
  const { providerImgSrc, providerName } = props;
  const navigate = useNavigate();

  const onClickLogo = () => {
    const environment = import.meta.env.VITE_APP_ENVIRONMENT;
    let providerId = '';

    switch (providerName) {
      case 'betski':
        navigate(`/casino/view-all/53`);
        // navigate(`/casino/providers/${providerName}/2`);
        break;
      case 'bg-gaming':
        if (environment === 'production') {
          providerId = '4';
        } else {
          providerId = '1';
        }
        navigate(`/casino/providers/${providerName}/${providerId}`);
        break;
      case 'thunderkick':
        if (environment === 'production') {
          providerId = '37';
        } else {
          providerId = '5';
        }
        navigate(`/casino/providers/${providerName}/${providerId}`);
        break;
      case 'inOut':
        if (environment === 'production') {
          providerId = '37'; // Temporary ID for InOut in production
        } else {
          providerId = '6';
        }
        navigate(`/casino/providers/${providerName}/${providerId}`);
        break;
      default:
        break;
    }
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
