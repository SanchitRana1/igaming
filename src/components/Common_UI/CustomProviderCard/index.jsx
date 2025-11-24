import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import ProviderCardWrapper from './style';

const CustomProviderCard = (props) => {
  const { providerImgSrc, logo } = props;
  const navigate = useNavigate();

  const onClickLogo = () => {
    switch (logo) {
      case 1:
        navigate(`/casino/view-all/53`);
        break;
      case 14:
        navigate(`/casino/view-all/78`);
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
