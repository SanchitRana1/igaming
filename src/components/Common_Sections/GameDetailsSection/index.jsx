import React, { useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import i18next from 'i18next';
import { startCase } from 'lodash';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import CustomGameCard from '../../Common_UI/CustomGameCard';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';
import ChevronUpIcon from '../../../assets/icons/Chevron-Up';
import GameDetailsWrapper from './style';

const GameDetailsSection = ({ nowPlayingGame, casinoGameEdge }) => {
  const theme = useTheme();
  const [isClose, setIsClose] = useState(true);
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { t } = useTranslation();
  const handleClick = () => {
    setIsClose((prev) => !prev);
  };

  // const gameEdge =
  //   nowPlayingGame && nowPlayingGame?.returnToPlayer !== null
  //     ? Number(100 - nowPlayingGame.returnToPlayer).toFixed(2)
  //     : '0.00';
  // // const gameEdge = (nowPlayingGame?.[0]?.CasinoProvider?.name?.en==='betskiOriginals') ? casinoGameEdge?.gameEdge?.houseEdge :nowPlayingGame?.returnToPlayer !== null
  // //     ? Number(100 - nowPlayingGame.returnToPlayer).toFixed(2)
  // //     : '0.00';
  // Check if game is Betski Original
  const isBetskiOriginal = nowPlayingGame?.CasinoProvider?.name?.en?.toLowerCase() === 'betskioriginals';

  let gameEdge = '0.00';

  if (isBetskiOriginal) {
    const matchedEdge = casinoGameEdge?.gameEdge;
    // console.log("matchedEdge?.houseEdge",matchedEdge?.houseEdge)
    gameEdge = (matchedEdge?.houseEdge && Number(matchedEdge?.houseEdge)?.toFixed(2)) || '0.00';
  } else if (nowPlayingGame?.returnToPlayer !== null && nowPlayingGame?.returnToPlayer !== undefined) {
    gameEdge = Number(100 - nowPlayingGame.returnToPlayer).toFixed(2);
  }
  return (
    <GameDetailsWrapper className="game-details-wrapper">
      <Box className="game-details-section">
        <Box className="game-details-wrap">
          <Box className={`game-details-box ${isClose ? 'game-details-box-close' : ''}`}>
            {/* Animate Game Card */}
            <AnimatePresence>
              {!isClose && (
                <motion.div
                  className="game-card-box"
                  initial={{ opacity: 0, width: 0, minWidth: 0, height: 0 }}
                  animate={{ opacity: 1, width: '9.5rem', minWidth: '9.5rem', height: 'auto' }}
                  exit={{ opacity: 0, width: 0, minWidth: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                  <CustomGameCard
                    gameImgSrc={
                      nowPlayingGame?.thumbnailUrl?.s1 ||
                      nowPlayingGame?.thumbnailUrl?.s2 ||
                      nowPlayingGame?.thumbnailUrl?.s3 ||
                      nowPlayingGame?.thumbnailUrl?.s4 ||
                      nowPlayingGame?.thumbnailUrl ||
                      (nowPlayingGame?.casinoGameId === 192
                        ? '../../../public/assets/images/stock-images/wheelImage.png'
                        : null)
                    }
                    noPlayBtn
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <Box className="text-content-wrap">
              <Box className="btn-wrap">
                <Typography variant="h6" className="game-name">
                  {startCase(nowPlayingGame?.name[i18next?.language])}
                </Typography>

                {(!isMobile || !isClose) && (
                  <Box className="btn-box">
                    <CustomButton buttonType="outlineButton">{t('betskiGame')}</CustomButton>
                    <CustomButton buttonType="tertiary"> {t('original')}</CustomButton>
                    <CustomButton buttonType="outlineButton">{t('mostPopular')}</CustomButton>
                  </Box>
                )}

                <Box className="collapse-btn-box">
                  <CustomButtonIcon buttonType="tertiary" className="collapse-btn" onClick={handleClick}>
                    {isClose ? <ChevronDownIcon /> : <ChevronUpIcon />}
                  </CustomButtonIcon>
                </Box>
              </Box>

              {!isClose && (
                <Box className="text-box">
                  <Typography variant="body1" className="para-text">
                    {nowPlayingGame?.description || t('noDescriptionAvailable')}
                  </Typography>
                  {/* <Typography variant="body1" className="para-text">
                  The Epic Games Store has a global audience of over 295M+ users, a standard 100%/0% revenue share up to
                  your first $1M in net revenue, per product, per year, and 88% / 12% after that, plus additional
                  no-cost services to help bring your game to market. For games built on Unreal Engine, engine royalty
                  fees are waived for in-store purchases using Epics payment system. In-app purchases and products using
                  their own payment processor are not exempt from engine royalties.
                </Typography> */}

                  <Typography variant="body1" className="edge-text">
                    {t('edge')}: {gameEdge}%
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </GameDetailsWrapper>
  );
};

export default GameDetailsSection;
