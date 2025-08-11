import React from 'react';
import { Box, Typography } from '@mui/material';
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

const bonusTypeMap = {
  level_up_bonus: 'Level-Up Bonuses',
  tier_up_bonus: 'Tier-Up Bonuses',
  instant_rakeback: 'Instant Rakeback',
  daily_bonus: 'Daily Bonuses',
  weekly_bonus: 'Weekly Bonuses',
  monthly_bonus: 'Monthly Bonuses',
  other_bonus: 'Other Bonuses',
  total_reward: 'Total Rewarded',
};

const ClaimedRewards = ({ claimedRewards }) => {
  const claimedRewardTypes = [
    'Total Rewarded',
    'Instant Rakeback',
    'Daily Bonuses',
    'Weekly Bonuses',
    'Monthly Bonuses',
    'Level-Up Bonuses',
    'Tier-Up Bonuses',
    'Other Bonuses',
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
              <CustomSectionHeading headingIcon={<TrophyIcon />} headingText="Claimed Rewards" />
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
                        {label === 'Other Bonuses' && (
                          <CustomTooltip title={<OtherBonusesTooltip />}>
                            <Box className="info-icon-box">
                              <InfoIcon className="info-icon" />
                            </Box>
                          </CustomTooltip>
                        )}
                      </Typography>
                      <Typography variant="h6" className="amount-text">
                        {amount > 0 ? formatCurrencyWithComma(Number(amount).toFixed(2)) : '$0.00'}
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
