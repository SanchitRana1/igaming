import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import GameCardWrapper from './style';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import PlayIcon from '../../../assets/icons/Play';
import HeartStrokeIcon from '../../../assets/icons/Heart-Stroke';
import HeartFillIcon from '../../../assets/icons/Heart-Fill';

const CustomGameCard = ({ gameImgSrc, gameRankNumber, handleFavouriteGame, game, onGamePlayRedirect }) => {
  const [isFavourite, setIsFavourite] = useState(game?.isFavorite || false);
  const { addToFavGamesLoading } = useSelector((state) => state.casino.allGames);

  const toggleFavourite = () => {
    handleFavouriteGame(game);
    setIsFavourite((prev) => !prev);
  };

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
        {!addToFavGamesLoading && (
          <CustomButtonIcon
            className={`favourite-btn ${isFavourite ? 'is-favourite' : ''}`}
            onClick={!addToFavGamesLoading && toggleFavourite}
          >
            {isFavourite ? <HeartFillIcon /> : <HeartStrokeIcon />}
          </CustomButtonIcon>
        )}

        <CustomButtonIcon className="play-btn" onClick={() => onGamePlayRedirect(game)}>
          <PlayIcon />
        </CustomButtonIcon>
      </Box>
    </GameCardWrapper>
  );
};

export default CustomGameCard;
