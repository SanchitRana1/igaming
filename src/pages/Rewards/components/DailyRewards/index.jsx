import React, { useState } from 'react';
import { Box, Divider, Typography, CircularProgress } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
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
import ClaimBonusModal from '../Bonuses/ClaimBonusModal';
import { claimBonusStart } from '../../../../redux-saga/bonus/bonus.redux';

const DailyRewards = () => {
  const { t } = useTranslation();
  const imgPath = '/assets/images/stock-images';

  const {
    isDailyRewardClaimable,
    isDailyRewardClaimed,
    isCurrentlyClaimingDailyReward,
    formattedDailyRewardAmount,
    claimLoading,
    dailyCalendarBonus,
  } = useDailyRewards();
  const dispatch = useDispatch();
  const [claimModalOpen, setClaimModalOpen] = useState(false);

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
    if (isCurrentlyClaimingDailyReward && claimLoading) return t('claiming');
    if (isDailyRewardClaimed) return t('claimed');
    return t('claimNow');
  };

  const getButtonProps = () => ({
    buttonType: 'secondary',
    disabled: !isDailyRewardClaimable || (isCurrentlyClaimingDailyReward && claimLoading) || isDailyRewardClaimed,
    onClick: isDailyRewardClaimable ? () => setClaimModalOpen(true) : undefined,
    endIcon: isCurrentlyClaimingDailyReward && claimLoading ? <CircularProgress size={16} /> : null,
  });

  const handleModalConfirm = (payload) => {
    dispatch(claimBonusStart(payload));
    setClaimModalOpen(false);
  };

  return (
    <DailyRewardsWrapper className="daily-rewards-wrapper">
      <Box className="daily-rewards-section">
        <Box className="daily-rewards-wrap">
          <Box className="daily-rewards-box">
            <Box className="heading-box">
              <CustomSectionHeading headingIcon={<TrophyIcon />} headingText={t('dailyRewards')} />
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
                          {i === 0 ? t('today') : `${i + 1} ${t('day')}`}
                        </Typography>
                      </Box>

                      <Box key={i} className="daily-rewards-card">
                        <Box className="daily-rewards-card-body">
                          <Box className="img-box">
                            <img src={`${imgPath}/treasure-img.webp`} alt={t('calendarIcon')} />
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

                        {/* <CustomButton {...(i === 0 ? getButtonProps() : { buttonType: 'secondary', disabled: true })}>
                          {i === 0 ? getButtonText() : t('claimNow')}
                        </CustomButton> */}
                        <CustomButton {...(i === 0 ? getButtonProps() : { buttonType: 'secondary', disabled: true })}>
                          {i === 0 ? getButtonText() : t('claimNow')}
                        </CustomButton>
                        {/* <CustomButton {...(i === 0 ? getButtonProps() : { buttonType: 'secondary', disabled: true })}>
                          {i === 0 && isCurrentlyClaimingDailyReward ? (
                            <CircularProgress size={16} color="inherit" />
                          ) : (
                            getButtonText()
                          )}
                        </CustomButton> */}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <ClaimBonusModal
        open={claimModalOpen}
        bonus={dailyCalendarBonus}
        onClose={() => setClaimModalOpen(false)}
        onConfirm={handleModalConfirm}
        isSubmitting={claimLoading}
        isBonusClaiming={isCurrentlyClaimingDailyReward}
        t={t}
      />
    </DailyRewardsWrapper>
  );
};

export default DailyRewards;
