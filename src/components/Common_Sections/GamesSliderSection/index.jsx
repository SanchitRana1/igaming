import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { useTranslation } from 'react-i18next';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { useNavigate } from 'react-router-dom';
import { NextButton, PrevButton, usePrevNextButtons } from './components/EmblaArrowButtons';
import CustomGameCard from '../../Common_UI/CustomGameCard';
import { formatName } from '../../../helpers/helper';
import GamesSliderWrapper from './style';
import i18n from '../../../translation';
import {
  // liveGamesSliderCards,
  BetskiOriginalCards,
} from '../../../pages/Casino/Home/components/GamesTabContent/constant';

const cardAnimation = {
  initial: { opacity: 0, x: '-100vw', y: '100%', scale: 0 },
  animate: { opacity: 1, x: 0, y: 0, scale: 1 },
  transition: (index) => ({
    duration: 0.5,
    ease: 'easeOut',
    delay: index * 0.1,
  }),
};

// Detect if running on iOS device
const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

const GamesSliderSection = ({ games, handleFavouriteGame, onGamePlayRedirect, isLoggedIn, onlyTopCasino }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: 'start',
      loop: false,
      dragFree: true,
    },
    [wheelGesturePlugin]
  );

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);

  const handleViewAll = () => {
    navigate(`/casino/view-all/${games?.gameSubCategoryId || 1}`);
  };

  // Select wrapper: iOS = <div>, non-iOS = <motion.div>
  const SlideWrapper = isIOS ? 'div' : motion.div;

  return (
    <GamesSliderWrapper className="games-slider-wrapper">
      <Box className="games-slider-section">
        <Box className="games-slider-wrap">
          <Box className="games-slider-box">
            {games?.CasinoGames?.length > 0 && (
              <>
                {/* Header */}
                <Box className="heading-wrap">
                  {games && (
                    <Box className="heading-text-box" onClick={handleViewAll}>
                      <Box className="icon-box">{games?.icon}</Box>
                      <Typography variant="h2" className="heading-text">
                        {formatName(games?.name?.[i18n.language] || games?.name?.en)}
                      </Typography>
                    </Box>
                  )}

                  <Box className="heading-btn-box">
                    <CustomButton buttonType="textButton" onClick={handleViewAll}>
                      {t('viewAll')}
                    </CustomButton>

                    <Box className="slider-btn-box">
                      <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                      <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
                    </Box>
                  </Box>
                </Box>

                {/* Slider */}
                <Box className="embla">
                  <Box className="embla__viewport" ref={emblaRef}>
                    <Box className="embla__container">
                      {/* Casino Games */}
                      {games?.CasinoGames?.map((gameCard, index) => (
                        <SlideWrapper
                          key={gameCard.id || index}
                          className="embla__slide"
                          {...(!isIOS && {
                            initial: cardAnimation.initial,
                            animate: cardAnimation.animate,
                            transition: cardAnimation.transition(index),
                          })}
                        >
                          <CustomGameCard
                            gameImgSrc={
                              gameCard?.thumbnailUrl?.s1 ||
                              gameCard?.thumbnailUrl?.s2 ||
                              gameCard?.thumbnailUrl?.s3 ||
                              gameCard?.thumbnailUrl?.s4 ||
                              gameCard?.thumbnailUrl ||
                              (gameCard?.casinoGameId === 192
                                ? '../../../public/assets/images/stock-images/wheelImage.png'
                                : null)
                            }
                            game={{ ...gameCard, subCategory: games?.subCategory }}
                            handleFavouriteGame={handleFavouriteGame}
                            onGamePlayRedirect={onGamePlayRedirect}
                            isLoggedIn={isLoggedIn}
                          />
                        </SlideWrapper>
                      ))}

                      {/* Live Casino Static Cards */}
                      {/* {games?.name?.en === 'Live Casino' &&
                        liveGamesSliderCards.map((staticCard, sIndex) => (
                          <SlideWrapper
                            key={`coming-live-${staticCard.id}-${sIndex}`}
                            className="embla__slide"
                            {...(!isIOS && {
                              initial: cardAnimation.initial,
                              animate: cardAnimation.animate,
                              transition: cardAnimation.transition((games?.CasinoGames?.length || 0) + sIndex),
                            })}
                          >
                            {staticCard.gameCardContent}
                          </SlideWrapper>
                        ))} */}

                      {/* Betski Originals Static Cards */}
                      {!onlyTopCasino &&
                        games?.name?.en === 'Betski Originals' &&
                        BetskiOriginalCards.map((staticCard, sIndex) => (
                          <SlideWrapper
                            key={`coming-betski-${staticCard.id}-${sIndex}`}
                            className="embla__slide"
                            {...(!isIOS && {
                              initial: cardAnimation.initial,
                              animate: cardAnimation.animate,
                              transition: cardAnimation.transition((games?.CasinoGames?.length || 0) + sIndex),
                            })}
                          >
                            {staticCard.gameCardContent}
                          </SlideWrapper>
                        ))}
                    </Box>
                  </Box>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Box>
    </GamesSliderWrapper>
  );
};

export default GamesSliderSection;
