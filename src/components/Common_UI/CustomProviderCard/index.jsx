import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import ProviderCardWrapper from './style';

const CustomProviderCard = (props) => {
  const { providerImgSrc, providerName } = props;
  const navigate = useNavigate();

  // const onClickLogo = () => {
  //   const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  //   let providerId = '';

  //   switch (providerName) {
  //     case 'betski':
  //       navigate(`/casino/view-all/53`);
  //       // navigate(`/casino/providers/${providerName}/2`);
  //       break;
  //     case 'bg-gaming':
  //       if (environment === 'production') {
  //         providerId = '4';
  //       } else {
  //         providerId = '1';
  //       }
  //       navigate(`/casino/providers/${providerName}/${providerId}`);
  //       break;
  //     case 'thunderkick':
  //       if (environment === 'production') {
  //         providerId = '37';
  //       } else {
  //         providerId = '5';
  //       }
  //       navigate(`/casino/providers/${providerName}/${providerId}`);
  //       break;
  //     case 'inOut':
  //       if (environment === 'production') {
  //         providerId = '38';
  //       } else {
  //         providerId = '6';
  //       }
  //       navigate(`/casino/providers/${providerName}/${providerId}`);
  //       break;

  //       case 'hacksaw':
  //       if (environment === 'production') {
  //         providerId = '40';
  //       } else {
  //         providerId = '8';
  //       }
  //       navigate(`/casino/providers/${providerName}/${providerId}`);
  //       break;
  //     default:
  //       break;
  //   }
  // };
  const onClickLogo = () => {
    const environment = import.meta.env.VITE_APP_ENVIRONMENT;
    const isProd = environment === 'production';

    // Special case for betski
    if (providerName === 'betski') {
      navigate(`/casino/view-all/53`);
      return;
    }

    // Mapping for provider → prod/dev ids
    const providerIdMap = {
      'bg-gaming': { prod: '4', dev: '1' },
      thunderkick: { prod: '37', dev: '5' },
      inOut: { prod: '38', dev: '6' },
      hacksaw: { prod: '40', dev: '8' },
      spribe: { prod: '49', dev: '16' },
      habanero: { prod: '48', dev: '17' },
    };

    const config = providerIdMap[providerName];
    if (!config) return; // if provider not listed, do nothing

    const providerId = isProd ? config.prod : config.dev;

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
