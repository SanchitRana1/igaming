/* eslint-disable react-refresh/only-export-components */
import React, { memo } from 'react';
import { Card, Skeleton } from '@mui/material';
import BonusCardWrapper from './style';

import BonusContent from './BonusContent';

const BonusCard = ({
  bannerDetails = null,
  // navigateToGame = null,
  // gameId = null,
  loading = false,
}) => (
  <BonusCardWrapper>
    <Card>
      {loading ? (
        <Skeleton variant="rectangular" animation="wave" />
      ) : (
        <BonusContent
          bannerDetails={bannerDetails}
          // navigateToGame={navigateToGame}
          // gameId={gameId}
        />
      )}
    </Card>
  </BonusCardWrapper>
);
export default memo(BonusCard);
