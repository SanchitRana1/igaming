import React, { useState } from 'react';
import { Box, Typography, Tooltip } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import GameCardWrapper from './style';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
// import PlayIcon from '../../../assets/icons/Play';
import HeartStrokeIcon from '../../../assets/icons/Heart-Stroke';
import HeartFillIcon from '../../../assets/icons/Heart-Fill';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const imgPath = '/assets/images/stock-images/';

const CustomGameCard = ({
  gameImgSrc,
  gameRankNumber,
  handleFavouriteGame,
  game,
  onGamePlayRedirect,
  isLoggedIn,
  isComingSoon = false,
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

  const handleClick = (e) => {
    if (isComingSoon) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (onGamePlayRedirect) {
      onGamePlayRedirect(game);
    }
  };

  const cardContent = (
    <GameCardWrapper
      className={`game-card ${isComingSoon ? 'coming-soon' : ''}`}
      onClick={handleClick}
      sx={{
        opacity: isComingSoon ? 0.5 : 1,
        cursor: isComingSoon ? 'not-allowed' : 'pointer',
        filter: isComingSoon ? 'brightness(0.6)' : 'none',
      }}
    >
      <Box className="game-img-box">
        <img src={gameImgSrc || `${imgPath}default-game-img.webp`} alt="Game" />

        {gameRankNumber && (
          <Box className="game-rank-box">
            <Typography component="span" className="game-rank-number">
              {gameRankNumber}
            </Typography>
          </Box>
        )}
      </Box>

      <Box className="game-card-overlay">
        {!addToFavGamesLoading && handleFavouriteGame && !isComingSoon && (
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

  if (isComingSoon) {
    return (
      <Tooltip title={t('comingSoon')} arrow placement="top">
        {cardContent}
      </Tooltip>
    );
  }

  return cardContent;
};

export default CustomGameCard;
