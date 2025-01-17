import React from 'react';
import { Card, Skeleton } from '@mui/material';
import FeaturedCardWrapper from './style';
import FeaturedContent from './FeaturedContent';

const FeaturedCard = ({ gameImg = '', navigateToGame = null, gameId = '', loading = false, favorite }) => (
  <FeaturedCardWrapper>
    <Card>
      {loading ? (
        <Skeleton variant="rectangular" animation="wave" />
      ) : (
        <FeaturedContent gameImg={gameImg} gameId={gameId} navigateToGame={navigateToGame} favorite={favorite} />
      )}
    </Card>
  </FeaturedCardWrapper>
);
export default FeaturedCard;
