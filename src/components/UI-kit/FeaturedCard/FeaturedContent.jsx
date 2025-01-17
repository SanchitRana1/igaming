import React from 'react';
import { Box, Button, CardContent } from '@mui/material';
import CustomImg from '../CustomImg';
import { PlayCircleIcon } from '../../../assets/icons';
import FavButton from '../../common-ui/FavButton';

const FeaturedContent = ({ gameImg, gameId, navigateToGame, favorite }) => (
  <CardContent>
    <Box className="feature-img-box">
      <CustomImg
        imgSrc={gameImg}
        fallBack="/assets/images/stock-images/featured-error-img.png"
        imgClass="feature-img"
        alt="Feature Img"
      />
    </Box>
    <Box className="card-overlay">
      <Button onClick={() => navigateToGame(gameId)} className="play-btn">
        <PlayCircleIcon />
      </Button>
      <FavButton className="favorite-btn" gameId={gameId} favorite={favorite} />
    </Box>
  </CardContent>
);

export default FeaturedContent;
