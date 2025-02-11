import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import GameCardWrapper from './style';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import PlayIcon from '../../../assets/icons/Play';
import HeartStrokeIcon from '../../../assets/icons/Heart-Stroke';
import HeartFillIcon from '../../../assets/icons/Heart-Fill';

const CustomGameCard = ({ gameImgSrc, gameRankNumber }) => {
  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <GameCardWrapper className="game-card">
      <Box className="game-img-box">
        <img src={gameImgSrc} alt="Game" />

        {gameRankNumber && (
          <Box className="game-rank-box">
            <Typography component="span" className="game-rank-number">
              {gameRankNumber}
            </Typography>
          </Box>
        )}
      </Box>
      <Box className="game-card-overlay">
        <CustomButtonIcon
          className={`favourite-btn ${isFavourite ? 'is-favourite' : ''}`}
          onClick={() => setIsFavourite(!isFavourite)}
        >
          {isFavourite ? <HeartFillIcon /> : <HeartStrokeIcon />}
        </CustomButtonIcon>

        <CustomButtonIcon className="play-btn">
          <PlayIcon />
        </CustomButtonIcon>
      </Box>
    </GameCardWrapper>
  );
};

export default CustomGameCard;
