import React from 'react';
import { Box, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import TrophyIcon from '../../../../assets/icons/Trophy';
import {
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from '../../../../components/Common_Sections/GamesSliderSection/components/EmblaArrowButtons';
import ClaimedRewardsWrapper from './style';

const ClaimedRewards = () => {
  const claimedRewardTypes = [
    'Total Rewarded',
    'Instant Rakeback',
    'Daily Bonuses',
    'Weekly Bonuses',
    'Monthly Bonuses',
    'Rankup Bonuses',
  ];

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

  return (
    <ClaimedRewardsWrapper className="claimed-rewards-wrapper">
      <Box className="claimed-rewards-section">
        <Box className="claimed-rewards-wrap">
          <Box className="claimed-rewards-box">
            <Box className="heading-box">
              <CustomSectionHeading headingIcon={<TrophyIcon />} headingText="Claimed Rewards" />
              <Box className="slider-btn-box">
                <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
              </Box>
            </Box>

            <Box className="embla">
              <Box className="embla__viewport" ref={emblaRef}>
                <Box className="embla__container">
                  {claimedRewardTypes.map((label) => (
                    <Box key={label} className="embla__slide">
                      <Box className="claimed-rewards-card">
                        <Box className="text-box">
                          <Typography variant="body1" className="label-text">
                            {label}
                          </Typography>
                          <Typography variant="h6" className="amount-text">
                            $0.00
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </ClaimedRewardsWrapper>
  );
};

export default ClaimedRewards;
