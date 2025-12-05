import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { useTranslation } from 'react-i18next';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
// import greenDotImage from '@stock-images/green-dot-img.webp';
import { useNavigate } from 'react-router-dom';
import { NextButton, PrevButton, usePrevNextButtons } from './components/EmblaArrowButtons';
import CustomGameCard from '../../Common_UI/CustomGameCard';
import { formatName } from '../../../helpers/helper';
import GamesSliderWrapper from './style';
import i18n from '../../../translation';
// Static_live_casino_cards
import {
  liveGamesSliderCards,
  BetskiOriginalCards,
} from '../../../pages/Casino/Home/components/GamesTabContent/constant';

const cardAnimation = {
  initial: {
    opacity: 0,
    x: '-100vw',
    y: '100%',
    scale: 0,
  },
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  },
  transition: (index) => ({
    duration: 0.5,
    ease: 'easeOut',
    delay: index * 0.1,
  }),
};

const GamesSliderSection = ({ games, handleFavouriteGame, onGamePlayRedirect, isLoggedIn }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      // slidesToScroll: 'auto',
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

  return (
    <GamesSliderWrapper className="games-slider-wrapper">
      <Box className="games-slider-section">
        <Box className="games-slider-wrap">
          <Box className="games-slider-box">
            {games?.CasinoGames?.length > 0 && (
              <>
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

                <Box className="embla">
                  <Box className="embla__viewport" ref={emblaRef}>
                    <Box className="embla__container">
                      {games?.CasinoGames?.map((gameCard, index) => (
                        <motion.div
                          key={gameCard.id || index}
                          className="embla__slide"
                          initial={cardAnimation.initial}
                          animate={cardAnimation.animate}
                          transition={cardAnimation.transition(index)}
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
                            // noPlayBtn
                          />
                        </motion.div>
                      ))}

                      {games?.name?.en === 'Live Casino' &&
                        liveGamesSliderCards.map((staticCard, sIndex) => (
                          <motion.div
                            key={`coming-live-${staticCard.id}-${sIndex}`}
                            className="embla__slide"
                            initial={cardAnimation.initial}
                            animate={cardAnimation.animate}
                            transition={cardAnimation.transition((games?.CasinoGames?.length || 0) + sIndex)}
                          >
                            {staticCard.gameCardContent}
                          </motion.div>
                        ))}

                      {games?.name?.en === 'Betski Originals' &&
                        BetskiOriginalCards.map((staticCard, sIndex) => (
                          <motion.div
                            key={`coming-betski-${staticCard.id}-${sIndex}`}
                            className="embla__slide"
                            initial={cardAnimation.initial}
                            animate={cardAnimation.animate}
                            transition={cardAnimation.transition((games?.CasinoGames?.length || 0) + sIndex)}
                          >
                            {staticCard.gameCardContent}
                          </motion.div>
                        ))}
                    </Box>
                  </Box>
                </Box>

                {/* 
                <Box className="playing-text-box">
                  <img src={greenDotImage} alt="Icon" />
                  <Typography variant="h2" className="playing-text">
                    {playingText} Playing
                  </Typography>
                </Box>
                */}
              </>
            )}
          </Box>
        </Box>
      </Box>
    </GamesSliderWrapper>
  );
};

export default GamesSliderSection;
