/* eslint-disable react-refresh/only-export-components */
import React, { memo } from 'react';
import { Card, Skeleton } from '@mui/material';
import SportsbookCardWrapper from './style';

import SportsbookContent from './SportsbookContent';

const SportsbookCard = ({
  // gameImg = null,
  // navigateToGame = null,
  // gameId = null,
  loading = false,
}) => (
  <SportsbookCardWrapper>
    <Card>
      {loading ? (
        <Skeleton variant="rectangular" animation="wave" />
      ) : (
        <SportsbookContent
        // gameImg={gameImg}
        // navigateToGame={navigateToGame}
        // gameId={gameId}
        />
      )}
    </Card>
  </SportsbookCardWrapper>
);
export default memo(SportsbookCard);
