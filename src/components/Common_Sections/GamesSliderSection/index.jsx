import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
// import greenDotImage from '@stock-images/green-dot-img.webp';
import GamesSliderWrapper from './style';
import { NextButton, PrevButton, usePrevNextButtons } from './components/EmblaArrowButtons';
import CustomGameCard from '../../Common_UI/CustomGameCard';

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

const GamesSliderSection = ({ games, handleFavouriteGame, onGamePlayRedirect }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    slidesToScroll: 'auto',
    align: 'start',
    loop: false,
  });

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);

  return (
    <GamesSliderWrapper className="games-slider-wrapper">
      <Box className="games-slider-section">
        <Box className="games-slider-wrap">
          <Box className="games-slider-box">
            {games?.length > 0 && (
              <>
                <Box className="heading-wrap">
                  {games[0] && (
                    <Box className="heading-text-box">
                      <Box className="icon-box">{games[0].GameCategory?.name?.en}</Box>
                      <Typography variant="h2" className="heading-text">
                        {games[0].GameCategory?.name?.en}
                      </Typography>
                    </Box>
                  )}

                  <Box className="heading-btn-box">
                    <CustomButton buttonType="textButton">View All</CustomButton>

                    <Box className="slider-btn-box">
                      <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                      <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
                    </Box>
                  </Box>
                </Box>

                <Box className="embla">
                  <Box className="embla__viewport" ref={emblaRef}>
                    <Box className="embla__container">
                      {games.map((gameCard, index) => (
                        <motion.div
                          key={gameCard.id || index}
                          className="embla__slide"
                          initial={cardAnimation.initial}
                          animate={cardAnimation.animate}
                          transition={cardAnimation.transition(index)}
                        >
                          {gameCard?.thumbnailUrl && (
                            <CustomGameCard
                              gameImgSrc={gameCard.thumbnailUrl.s1}
                              game={gameCard}
                              handleFavouriteGame={handleFavouriteGame}
                              onGamePlayRedirect={onGamePlayRedirect}
                            />
                          )}
                        </motion.div>
                      ))}
                    </Box>
                  </Box>
                </Box>

                {/* {playingText && (
                  <Box className="playing-text-box">
                    <img src={greenDotImage} alt="Icon" />
                    <Typography variant="h2" className="playing-text">
                      {playingText} Playing
                    </Typography>
                  </Box>
                )} */}
              </>
            )}
          </Box>
        </Box>
      </Box>
    </GamesSliderWrapper>
  );
};

export default GamesSliderSection;
