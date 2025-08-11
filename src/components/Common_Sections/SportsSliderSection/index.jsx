import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
// import greenDotImage from '@stock-images/green-dot-img.webp';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { NextButton, PrevButton, usePrevNextButtons } from './components/EmblaArrowButtons';
import CustomSportCard from '../../Common_UI/CustomSportCard';
// import { formatName } from '../../../helpers/helper';
import SportsSliderWrapper from './style';
import i18n from '../../../translation';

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

const SportsSliderSection = ({ headingIcon, headingText, sports }) => {
  const {
    topLiveMatches,
    topLiveMatchesLoading,
    // liveMatchesCurrentPage, liveMatchesTabChangeLoading, liveMatchesTotalPage
  } = useSelector((state) => state.sportsbook.matches);
  const navigate = useNavigate();

  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      slidesToScroll: 'auto',
      align: 'start',
      loop: false,
    },
    [wheelGesturePlugin]
  );

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);

  const handleViewAll = () => {
    navigate(`/sportsbook`);
  };

  return (
    <SportsSliderWrapper className="sports-slider-wrapper">
      <Box className="sports-slider-section">
        <Box className="sports-slider-wrap">
          <Box className="sports-slider-box">
            {/* {sports?.sportsGames?.length > 0 && ( */}
            {!topLiveMatchesLoading && topLiveMatches?.length > 0 && (
              <>
                <Box className="heading-wrap">
                  {sports && (
                    <Box className="heading-text-box">
                      <Box className="icon-box">{headingIcon}</Box>
                      <Typography variant="h2" className="heading-text" onClick={handleViewAll}>
                        {headingText}
                      </Typography>
                    </Box>
                  )}

                  <Box className="heading-btn-box">
                    <CustomButton buttonType="textButton" onClick={handleViewAll}>
                      View All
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
                      {/* {sports?.sportsGames?.map((sportCard, index) => ( */}
                      {/* {topSportMatches?.[0]?.matches?.map((matchDetails, index) => (
                        <motion.div
                          key={matchDetails?.matchId || index}
                          className="embla__slide"
                          initial={cardAnimation.initial}
                          animate={cardAnimation.animate}
                          transition={cardAnimation.transition(index)}
                        >
                          <CustomSportCard
                            // sportName={sportCard.sportName}
                            // teamNameA={sportCard.teamNameA}
                            teamImgA={sports?.sportsGames?.[0].teamImgA}
                            // teamNameB={sportCard.teamNameB}
                            teamImgB={sports?.sportsGames?.[0].teamImgB}
                            scoreText={sports?.sportsGames?.[0].scoreText}
                            // scoreSubtext={sportCard.scoreSubtext}
                            // oddsList={sportCard.oddsList}
                            // oddsMarketsCount={sportCard.oddsMarketsCount}
                            matchDate={matchDetails?.matchDate}
                            teams={matchDetails?.teams}
                            marketsLength={matchDetails?.totalMarket || 0}
                            matchId={matchDetails?.matchId}
                            sportId={matchDetails?.sportId}
                            isFav={!!matchDetails?.favoriteMatch?.length}
                            // isLive
                            providerMatchId={matchDetails?.providerMatchId}
                            matchTime={matchDetails?.matchTime}
                            matchStatus={matchDetails?.currentState || ''}
                            countryName={matchDetails?.country?.countryName?.en || ''}
                            matchDetails={matchDetails}
                            // betStatus={betStatus}
                            matchScore={matchDetails?.score}
                          />
                        </motion.div>
                      ))} */}
                      {topLiveMatches?.flatMap((tournament) => {
                        const matchTitle = tournament?.tournamentName?.[i18n.language];
                        const sportInfo = tournament?.Sport;

                        return tournament?.matches?.map((matchDetails, index) => (
                          <motion.div
                            key={matchDetails?.matchId || index}
                            className="embla__slide"
                            initial={cardAnimation.initial}
                            animate={cardAnimation.animate}
                            transition={cardAnimation.transition(index)}
                          >
                            <CustomSportCard
                              matchTitle={matchTitle}
                              // teamImgA={sports?.sportsGames?.[0]?.teamImgA}
                              // teamImgB={sports?.sportsGames?.[0]?.teamImgB}
                              scoreText={sports?.sportsGames?.[0]?.scoreText}
                              sportInfo={sportInfo}
                              matchDate={matchDetails?.matchDate}
                              teams={matchDetails?.teams}
                              marketsLength={matchDetails?.totalMarket || 0}
                              matchId={matchDetails?.matchId}
                              sportId={matchDetails?.sportId}
                              isFav={!!matchDetails?.favoriteMatch?.length}
                              providerMatchId={matchDetails?.providerMatchId}
                              matchTime={matchDetails?.matchTime}
                              matchStatus={matchDetails?.currentState || ''}
                              countryName={matchDetails?.country?.countryName?.en || ''}
                              matchDetails={matchDetails}
                              matchScore={matchDetails?.score}
                            />
                          </motion.div>
                        ));
                      })}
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
    </SportsSliderWrapper>
  );
};

export default SportsSliderSection;
