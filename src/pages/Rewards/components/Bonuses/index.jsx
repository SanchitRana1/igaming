import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import ArrowRightIcon from '../../../../assets/icons/Arrow-Right';
import RewardInstantIcon from '../../../../assets/icons/Reward-Instant';
import RewardDailyIcon from '../../../../assets/icons/Reward-Daily';
import RewardWeeklyIcon from '../../../../assets/icons/Reward-Weekly';
import RewardMonthlyIcon from '../../../../assets/icons/Reward-Monthly';
import InfoIcon from '../../../../assets/icons/Info';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
import BonusesWrapper from './style';

const Bonuses = () => {
  const bonusesType = [
    {
      titleText: 'Daily Reward',
      paraText: 'Claim exciting rewards every day just by logging in and playing!',
      icon: <RewardDailyIcon />,
    },
    {
      titleText: 'Instant Rakeback',
      paraText: 'Get a portion of your wagers back instantly—no waiting, no hassle!',
      icon: <RewardInstantIcon />,
    },
    {
      titleText: 'Daily Rakeback',
      paraText: 'Earn back a share of your daily bets and boost your balance every day.',
      icon: <RewardDailyIcon />,
    },
    {
      titleText: 'Weekly Rakeback',
      paraText: 'Enjoy consistent returns on your gameplay with weekly cashback rewards.',
      icon: <RewardWeeklyIcon />,
    },
    {
      titleText: 'Monthly Cashback',
      paraText: 'Play more, earn more—get a lump-sum cashback every month based on your activity.',
      icon: <RewardMonthlyIcon />,
    },
  ];

  return (
    <BonusesWrapper className="bonuses-wrapper">
      <Box className="bonuses-section">
        <Box className="bonuses-wrap">
          <Box className="bonuses-box">
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="Bonuses" />

            <Box className="bonuses-grid">
              {bonusesType.map(({ titleText, paraText, image, icon }) => (
                <Box key={titleText} className="bonus-card">
                  <Box className="text-box">
                    <Typography variant="h6" className="title-text">
                      {titleText}
                      <CustomTooltip title={paraText}>
                        <Box className="info-icon-box">
                          <InfoIcon className="info-icon" />
                        </Box>
                      </CustomTooltip>
                    </Typography>
                    {/* <Typography variant="body1" className="para-text">
                      {paraText}
                    </Typography> */}
                  </Box>
                  <Box className="img-box">{image ? <img src={image} alt={titleText} /> : icon}</Box>
                  <Box className="btn-box">
                    <CustomButton buttonType="primary" endIcon={<ArrowRightIcon />}>
                      Claim Bonus
                    </CustomButton>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </BonusesWrapper>
  );
};

export default Bonuses;
