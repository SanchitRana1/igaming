import React from 'react';
import { Box, Divider, Typography, CircularProgress } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import TrophyIcon from '../../../../assets/icons/Trophy';
import {
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from '../../../../components/Common_Sections/GamesSliderSection/components/EmblaArrowButtons';
import DailyRewardsWrapper from './style';
import useDailyRewards from './hooks/useDailyRewards';

const DailyRewards = () => {
  const imgPath = '/assets/images/stock-images';

  const {
    handleClaimDailyReward,
    isDailyRewardClaimable,
    isDailyRewardClaimed,
    isCurrentlyClaimingDailyReward,
    formattedDailyRewardAmount,
  } = useDailyRewards();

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

  const getDateForDay = (dayIndex) => {
    const today = new Date();
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() + dayIndex);

    const month = targetDate.toLocaleDateString('en-US', { month: 'short' });
    const day = targetDate.getDate();

    return `${month} ${day}`;
  };

  const getButtonText = () => {
    if (isCurrentlyClaimingDailyReward) return 'Claiming...';
    if (isDailyRewardClaimed) return 'Claimed';
    return 'Claim Now';
  };

  const getButtonProps = () => ({
    buttonType: 'secondary',
    disabled: !isDailyRewardClaimable || isCurrentlyClaimingDailyReward || isDailyRewardClaimed,
    onClick: isDailyRewardClaimable ? handleClaimDailyReward : undefined,
    endIcon: isCurrentlyClaimingDailyReward ? <CircularProgress size={16} /> : null,
  });

  return (
    <DailyRewardsWrapper className="daily-rewards-wrapper">
      <Box className="daily-rewards-section">
        <Box className="daily-rewards-wrap">
          <Box className="daily-rewards-box">
            <Box className="heading-box">
              <CustomSectionHeading headingIcon={<TrophyIcon />} headingText="Daily Rewards" />
              <Box className="slider-btn-box">
                <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
              </Box>
            </Box>

            <Box className="embla">
              <Box className="embla__viewport" ref={emblaRef}>
                <Box className="embla__container">
                  {[...Array(7)].map((_, i) => (
                    <Box key={i} className="embla__slide">
                      <Box className="days-counter-box">
                        <Divider />
                        <Typography component="span" className="days-counter">
                          {i === 0 ? 'Today' : `${i + 1} Day`}
                        </Typography>
                      </Box>

                      <Box key={i} className="daily-rewards-card">
                        <Box className="daily-rewards-card-body">
                          <Box className="img-box">
                            <img src={`${imgPath}/treasure-img.webp`} alt="Calendar Icon" />
                          </Box>
                          <Box className="text-box">
                            <Typography variant="h5" className="title-text">
                              {i === 0 ? formattedDailyRewardAmount : '$0.00'}
                            </Typography>
                            <Typography variant="h6" className="subtitle-text">
                              {getDateForDay(i)}
                            </Typography>
                          </Box>
                        </Box>

                        <CustomButton {...(i === 0 ? getButtonProps() : { buttonType: 'secondary', disabled: true })}>
                          {i === 0 ? getButtonText() : 'Claim Now'}
                        </CustomButton>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </DailyRewardsWrapper>
  );
};

export default DailyRewards;
