import React from 'react';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import FeaturedCard from '../../../../../components/UI-kit/FeaturedCard/FeaturedCard';
import notify from '../../../../../helpers/notify.helpers';
import { toggleLoginModal } from '../../../../../redux-saga/UI/UI.redux';
import { FeaturedSliderWrapper } from '../style';
import HeadingFeaturedSlider from '../HeadingGamesSlider';
import { NextButton, PrevButton, SliderButtonBox } from '../../../../../components/common-ui/CarouselButtons';
import useCustomCarousel from '../../../../../hooks/useCustomCarousel';
import useCaraouselButtonsActions from '../../../../../hooks/useCaraouselButtonsActions';

const FeaturedSliderWrap = ({ games, isLoggedIn, walletAmount }) => {
  const [ emblaRef, emblaApi ] = useCustomCarousel({ dragFree: true });
  const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const navigateToGame = (gameId, isDemo) => {
    if (!isLoggedIn && !isDemo) {
      dispatch(toggleLoginModal());
      return;
    }
    if (Number(walletAmount) === 0) {
      notify('ERROR', t('COMMON.INSUFFICIENT_BALANCE'));
      return;
    }
    navigate(`/game/${ isDemo ? 'demo' : 'play' }/${ gameId }`);
  };

  return (
    <FeaturedSliderWrapper>
      <Box className="games-slider-wrap">
        <Box className="game-slider-box">
          <Box className="slider-header-wrap">
            <HeadingFeaturedSlider headingNameKey="HOME.FEATURED" />
            <SliderButtonBox>
              <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
              <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
            </SliderButtonBox>
          </Box>
          <Box className="embla" ref={emblaRef}>
            <Box className="embla__container">
              {games.map((item) => (
                <Box className="embla__slide" key={item.casinoGameId}>
                  <FeaturedCard
                    gameImg={item?.thumbnailUrl?.s3}
                    navigateToGame={navigateToGame}
                    gameId={item.casinoGameId}
                    favorite={!!item?.favorite?.length}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </FeaturedSliderWrapper>
  );
};

export default FeaturedSliderWrap;
