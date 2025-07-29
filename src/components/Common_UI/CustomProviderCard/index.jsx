import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import ProviderCardWrapper from './style';

const CustomProviderCard = (props) => {
  const { providerImgSrc, betskiLogo } = props;
  const navigate = useNavigate();

  const onClickLogo = () => {
    if (betskiLogo) {
      navigate(`/casino/view-all/53`);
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
