import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { useLocation } from 'react-router-dom';
import greenDotImage from '@stock-images/green-dot-img.webp';
import GamesSliderWrapper from './style';
import { NextButton, PrevButton, usePrevNextButtons } from './components/EmblaArrowButtons';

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

// Detect iOS
const isIOS = typeof navigator !== 'undefined' && /iPhone|iPad|iPod/i.test(navigator.userAgent);

const GamesSliderSection = ({ headingIcon, headingText, playingText, gamesSlider = [] }) => {
  const location = useLocation();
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

  // Wrapper: iOS = div, Others = motion.div
  const SlideWrapper = isIOS ? 'div' : motion.div;

  return (
    <GamesSliderWrapper className="games-slider-wrapper" isSportsbookPage={location.pathname.startsWith('/sportsbook')}>
      <Box className="games-slider-section">
        <Box className="games-slider-wrap">
          <Box className="games-slider-box">
            {gamesSlider.length > 0 && (
              <>
                <Box className="heading-wrap">
                  {headingText && (
                    <Box className="heading-text-box">
                      <Box className="icon-box">{headingIcon}</Box>
                      <Typography variant="h2" className="heading-text">
                        {headingText}
                      </Typography>
                    </Box>
                  )}

                  <Box className="heading-btn-box">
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
                      {gamesSlider.map((gameCard, index) => (
                        <SlideWrapper
                          key={gameCard.id || index}
                          className="embla__slide"
                          {...(!isIOS && {
                            initial: cardAnimation.initial,
                            animate: cardAnimation.animate,
                            transition: cardAnimation.transition(index),
                          })}
                        >
                          {gameCard.gameCardContent}
                        </SlideWrapper>
                      ))}
                    </Box>
                  </Box>
                </Box>

                {playingText && (
                  <Box className="playing-text-box">
                    <img src={greenDotImage} alt="Icon" />
                    <Typography variant="h2" className="playing-text">
                      {playingText}
                    </Typography>
                  </Box>
                )}
              </>
            )}
          </Box>
        </Box>
      </Box>
    </GamesSliderWrapper>
  );
};

export default GamesSliderSection;
