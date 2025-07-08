import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import ArrowRightIcon from '../../../../assets/icons/Arrow-Right';
import BonusesWrapper from './style';

const Bonuses = () => {
  const imgPath = '/assets/images/stock-images';

  const bonusesType = [
    {
      titleText: 'Instant Rakeback',
      paraText:
        'Get a percentage of your wagers back instantly—no waiting, no hassle. The more you play, the more you earn!',
      image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: 'Daily Bonus',
      paraText: 'Log in every day to claim exciting rewards and surprise perks. Your daily dose of fun starts here!',
      image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: 'Weekly Bonus',
      paraText: 'Stay active all week and unlock special bonuses every weekend. Loyalty pays off!',
      image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: 'Monthly Bonus',
      paraText:
        'End the month on a high note with exclusive rewards based on your activity. The bigger your play, the better the bonus!',
      image: `${imgPath}/level-chairman.svg`,
    },
  ];

  return (
    <BonusesWrapper className="bonuses-wrapper">
      <Box className="bonuses-section">
        <Box className="bonuses-wrap">
          <Box className="bonuses-box">
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="Bonuses" />

            <Box className="bonuses-grid">
              {bonusesType.map(({ titleText, paraText, image }) => (
                <Box key={titleText} className="bonus-card">
                  <Box className="img-box">
                    <img src={`${image}`} alt={titleText} />
                  </Box>
                  <Box className="text-box">
                    <Typography variant="h6" className="title-text">
                      {titleText}
                    </Typography>
                    <Typography variant="body1" className="para-text">
                      {paraText}
                    </Typography>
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
