/* eslint-disable react-refresh/only-export-components */
import React, { memo } from 'react';
import { Card, Skeleton } from '@mui/material';
import FeaturedParlaysCardWrapper from './style';

import FeaturedParlaysContent from './FeaturedParlaysContent';

const FeaturedParlaysCard = ({
  // gameImg = null,
  // navigateToGame = null,
  // gameId = null,
  loading = false,
}) => (
  <FeaturedParlaysCardWrapper>
    <Card>
      {loading ? (
        <Skeleton variant="rectangular" animation="wave" />
      ) : (
        <FeaturedParlaysContent
        // gameImg={gameImg}
        // navigateToGame={navigateToGame}
        // gameId={gameId}
        />
      )}
    </Card>
  </FeaturedParlaysCardWrapper>
);
export default memo(FeaturedParlaysCard);
