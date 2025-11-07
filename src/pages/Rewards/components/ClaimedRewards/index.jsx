import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
// import useEmblaCarousel from 'embla-carousel-react';
// import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import TrophyIcon from '../../../../assets/icons/Trophy';
import InfoIcon from '../../../../assets/icons/Info';
// import {
//   NextButton,
//   PrevButton,
//   usePrevNextButtons,
// } from '../../../../components/Common_Sections/GamesSliderSection/components/EmblaArrowButtons';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
import OtherBonusesTooltip from './components/ClaimedBonusesTooltip';
import ClaimedRewardsWrapper from './style';
import { formatCurrencyWithComma } from '../../../../helpers/helper';

const ClaimedRewards = ({ claimedRewards, isClaimRewardsLoading }) => {
  const { t } = useTranslation();

  const bonusTypeMap = {
    level_up_bonus: t('levelUpBonuses'),
    tier_up_bonus: t('tierUpBonuses'),
    instant_rakeback: t('instantRakeback'),
    daily_bonus: t('dailyBonuses'),
    weekly_bonus: t('weeklyBonuses'),
    monthly_bonus: t('monthlyBonuses'),
    other_bonus: t('otherBonuses'),
    total_reward: t('totalRewarded'),
  };
  const claimedRewardTypes = [
    t('totalRewarded'),
    t('instantRakeback'),
    t('dailyBonuses'),
    t('weeklyBonuses'),
    t('monthlyBonuses'),
    t('levelUpBonuses'),
    t('tierUpBonuses'),
    t('otherBonuses'),
  ];
  // console.log("claimedRewards",claimedRewards)
  const rewardsMap = claimedRewards?.reduce((acc, item) => {
    const label = bonusTypeMap[item?.bonus_type];
    if (label) {
      acc[label] = item?.total_amount;
    }
    return acc;
  }, {});
  // const wheelGesturePlugin = WheelGesturesPlugin({
  //   forceWheelAxis: 'x',
  // });

  // const [emblaRef, emblaApi] = useEmblaCarousel(
  //   {
  //     slidesToScroll: 'auto',
  //     align: 'start',
  //     loop: false,
  //   },
  //   [wheelGesturePlugin]
  // );

  // const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);

  return (
    <ClaimedRewardsWrapper className="claimed-rewards-wrapper">
      <Box className="claimed-rewards-section">
        <Box className="claimed-rewards-wrap">
          <Box className="claimed-rewards-box">
            <Box className="heading-box">
              <CustomSectionHeading headingIcon={<TrophyIcon />} headingText={t('claimedRewards')} />
              {/* <Box className="slider-btn-box">
                <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
              </Box> */}
            </Box>

            <Box className="claimed-rewards-cards-grid-box">
              {claimedRewardTypes.map((label) => {
                const amount = rewardsMap?.[label] || 0;
                return (
                  <Box className="claimed-rewards-card" key={label}>
                    <Box className="text-box">
                      <Typography variant="body1" className="label-text">
                        {label}
                        {label === t('otherBonuses') && (
                          <CustomTooltip title={<OtherBonusesTooltip />}>
                            <Box className="info-icon-box">
                              <InfoIcon className="info-icon" />
                            </Box>
                          </CustomTooltip>
                        )}
                      </Typography>
                      <Typography variant="h6" className="amount-text">
                        {isClaimRewardsLoading ? (
                          <CircularProgress size={20} color="secondary" />
                        ) : amount > 0 ? (
                          formatCurrencyWithComma(Number(amount).toFixed(2))
                        ) : (
                          '$0.00'
                        )}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>

            {/* <Box className="embla">
              <Box className="embla__viewport" ref={emblaRef}>
                <Box className="embla__container">
                  {claimedRewardTypes.map((label) => (
                    <Box key={label} className="embla__slide">
                      <Box className="claimed-rewards-card">
                        <Box className="text-box">
                          <Typography variant="body1" className="label-text">
                            {label}
                            <CustomTooltip title={<OtherBonusesTooltip />}>
                              <Box className="info-icon-box">
                                <InfoIcon className="info-icon" />
                              </Box>
                            </CustomTooltip>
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
            </Box> */}

            {/* <Box className="other-bonuses-box">
              <Box className="text-box">
                <Typography variant="body1" className="label-text">
                  Other Bonuses
                  <CustomTooltip title={<OtherBonusesTooltip />}>
                    <Box className="info-icon-box">
                      <InfoIcon className="info-icon" />
                    </Box>
                  </CustomTooltip>
                </Typography>
                <Typography variant="h6" className="amount-text">
                  $0.00
                </Typography>
              </Box>
            </Box> */}
          </Box>
        </Box>
      </Box>
    </ClaimedRewardsWrapper>
  );
};

export default ClaimedRewards;
