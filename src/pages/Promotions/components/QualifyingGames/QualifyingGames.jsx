import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import {
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from '../../../../components/Common_Sections/GamesSliderSection/components/EmblaArrowButtons';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import QualifyingGamesWrapper from './style';
import CustomLinearProgress from '../../../../components/Common_UI/CustomLinearProgress';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';

const QualifyingGames = ({ games = [] }) => {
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
    navigate(`/casino/view-all/`);
  };

  return (
    <QualifyingGamesWrapper className="qualifying-games-wrapper">
      <Box className="heading-wrap">
        <Box className="heading-text-box" onClick={handleViewAll}>
          {/* <Box className="icon-box">{games?.icon}</Box> */}
          <Typography variant="h2" className="heading-text">
            Qualifying Games
          </Typography>
        </Box>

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

      <Box className="progress-bar-wrap">
        <Box className="progress-level-box">
          <Typography className="title-text">Your Progress</Typography>
          <Typography className="level-text">
            0/6
            <CircleCheckIcon />
          </Typography>
        </Box>

        <CustomLinearProgress value={60} />
      </Box>

      <Box className="embla">
        <Box className="embla__viewport" ref={emblaRef}>
          <Box className="embla__container">
            {games?.map((gameCard, index) => (
              <Box key={gameCard.id || index} className="embla__slide">
                <Box className="game-card-wrap">
                  <Box className="game-card">
                    <Box className="game-img-box">
                      <img src={gameCard?.thumbnailUrl} alt="Game" />
                    </Box>
                  </Box>

                  <Typography variant="div" className="game-indicator-box">
                    {gameCard?.gameIndicator}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </QualifyingGamesWrapper>
  );
};

export default QualifyingGames;
