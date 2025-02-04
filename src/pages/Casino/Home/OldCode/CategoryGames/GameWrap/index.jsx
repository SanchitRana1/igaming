/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import React, { useCallback } from 'react';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { GamesSliderWrapper } from '../../../../GamesSlider/style';
import HeadingGamesSlider from '../../../../GamesSlider/HeadingGamesSlider';
import GameCard from '../../../../../../components/UI-kit/GameCard/GameCard';
import useCustomCarousel from '../../../../../../hooks/useCustomCarousel';
import { NextButton, PrevButton, SliderButtonBox } from '../../../../../components/common-ui/CarouselButtons';
import useCaraouselButtonsActions from '../../../../../../hooks/useCaraouselButtonsActions';
import { GAME_SLIDER_SLIDES_LIMIT } from '../../../../../../constants';

const GameWrap = ({ category, navigateToGame, language }) => {
  const navigate = useNavigate();
  const categoryName = category.name?.[language] || 'Category';
  const [emblaRef, emblaApi] = useCustomCarousel({ dragFree: true });
  const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi);

  const navigateToAllGames = useCallback(() => {
    navigate(`/casino/${categoryName}/${category?.gameSubCategoryId}`);
  }, [categoryName, category.gameSubCategoryId, navigate]);

  return category?.casinoGames.length > 8 ? (
    <GamesSliderWrapper>
      <Box className="games-slider-wrap">
        <Box className="game-slider-box">
          <Box className="slider-header-wrap">
            <HeadingGamesSlider headingName={categoryName} navigateToAllGames={navigateToAllGames} />
            <SliderButtonBox>
              <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
              <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
            </SliderButtonBox>
          </Box>
          <Box className="embla" ref={emblaRef}>
            <Box className="embla__container">
              {category &&
                category?.casinoGames.map((game, index) => {
                  if (index > GAME_SLIDER_SLIDES_LIMIT) {
                    return null;
                  }
                  return (
                    <Box className="embla__slide" key={game?.casinoGameId}>
                      <GameCard
                        gameImg={game?.uptProviderImage?.s1 || game?.thumbnailUrl?.s1}
                        navigateToGame={navigateToGame}
                        gameId={game?.casinoGameId}
                        favorite={!!game?.favorite?.length}
                      />
                    </Box>
                  );
                })}
            </Box>
          </Box>
        </Box>
      </Box>
    </GamesSliderWrapper>
  ) : null;
};

export default GameWrap;
