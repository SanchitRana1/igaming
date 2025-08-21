import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import GameCardWrapper from './style';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
// import PlayIcon from '../../../assets/icons/Play';
import HeartStrokeIcon from '../../../assets/icons/Heart-Stroke';
import HeartFillIcon from '../../../assets/icons/Heart-Fill';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const CustomGameCard = ({
  gameImgSrc,
  gameRankNumber,
  handleFavouriteGame,
  game,
  onGamePlayRedirect,
  isLoggedIn,
  // noPlayBtn,
}) => {
  const [isFavourite, setIsFavourite] = useState(
    game?.isFavorite || game?.favoriteGameId || game?.favouriteGame || false
  );
  const { addToFavGamesLoading } = useSelector((state) => state.casino.allGames);
  const { t } = useTranslation();

  const toggleFavourite = (e) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      return openErrorToaster({ message: t('loginFirstFavourite') });
    }
    handleFavouriteGame(game);
    setIsFavourite((prev) => !prev);
    return null;
  };

  return (
    <GameCardWrapper
      className="game-card"
      onClick={() => onGamePlayRedirect(game)}
      // sx={{
      //   pointerEvents: noPlayBtn ? 'none' : 'auto',
      // }}
    >
      <Box className="game-img-box">
        <img src={gameImgSrc || '../../../../public/assets/images/stock-images/default-game-img.webp'} alt="Game" />

        {gameRankNumber && (
          <Box className="game-rank-box">
            <Typography component="span" className="game-rank-number">
              {gameRankNumber}
            </Typography>
          </Box>
        )}
      </Box>

      <Box className="game-card-overlay">
        {!addToFavGamesLoading && handleFavouriteGame && (
          <CustomButtonIcon
            className={`favourite-btn ${isFavourite ? 'is-favourite' : ''}`}
            onClick={(e) => !addToFavGamesLoading && toggleFavourite(e)}
          >
            {isFavourite ? <HeartFillIcon /> : <HeartStrokeIcon />}
          </CustomButtonIcon>
        )}

        {/* {!noPlayBtn && (
          <CustomButtonIcon
            className="play-btn"
            onClick={(e) => {
              e.stopPropagation();
              onGamePlayRedirect(game);
            }}
          >
            <PlayIcon />
          </CustomButtonIcon>
        )} */}
      </Box>
    </GameCardWrapper>
  );
};

export default CustomGameCard;
