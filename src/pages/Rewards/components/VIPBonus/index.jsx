import React from 'react';
import { Box, LinearProgress, Typography } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import LockIcon from '../../../../assets/icons/Lock';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import VIPBonusWrapper from './style';

const VIPBonus = () => {
  const bgImgSrc = '/assets/images/stock-images/promotion-bg-icon.webp';
  const imgPath = '/assets/images/stock-images';

  const vipBonusType = [
    {
      titleText: 'Weekly Cashback',
      // paraText: 'Get rewarded every week with a percentage of your losses back!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: 'Monthly Cashback',
      // paraText: 'Enjoy a monthly bonus with cashback on all your gameplay!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: 'Sports Weekly Cashback',
      // paraText: 'Score weekly cashback on all your sports bets—win or lose!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: 'Recharge Boost',
      // paraText: 'Top up and get an instant bonus to boost your balance!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: 'Taco Tuesday',
      // paraText: 'Spice up your Tuesdays with tasty bonuses and special offers!',
      // image: `${imgPath}/level-chairman.svg`,
    },
  ];

  return (
    <VIPBonusWrapper className="vip-bonus-wrapper">
      <Box className="vip-bonus-section">
        <Box className="vip-bonus-wrap">
          <Box className="vip-bonus-box">
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="VIP Level-Up Bonus" />

            <Box className="vip-bonus-grid">
              <Box className="vip-bonus-card">
                <Box className="vip-bonus-card-body">
                  <Box className="img-box">
                    <img src={bgImgSrc} alt="Icon" />
                  </Box>

                  <Box className="vip-progress-wrap">
                    <Typography variant="h6" className="vip-progress-title-text">
                      VIP 0
                    </Typography>
                    <Box className="vip-progress-box">
                      <Typography variant="label" className="vip-progress-text">
                        <Typography component="span">X USD</Typography>
                        <Typography component="span">X USD</Typography>
                      </Typography>
                      <LinearProgress variant="determinate" value={25} />
                      <Typography variant="label" className="vip-progress-text">
                        <Typography component="span">X USD until VIP 1</Typography>
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Typography variant="label" className="btn-label-text">
                  <Typography component="span">Total VIP Level-Up Bonus Claimed:</Typography>
                  <Typography component="span">$0.00</Typography>
                </Typography>

                <CustomButton buttonType="secondary" fullWidth startIcon={<LockIcon />}>
                  Available at VIP 22
                </CustomButton>
              </Box>

              <Box className="vip-bonus-details-card">
                <Box className="vip-bonus-details-card-body">
                  <Box className="text-box">
                    <Typography className="heading-text">VIP Real Life Rewards</Typography>

                    <Box className="vip-bonus-grid">
                      {vipBonusType.map(({ titleText, paraText, image }) => (
                        <Box key={titleText} className="vip-bonus-details-card-box">
                          {image && (
                            <Box className="img-box">
                              <img src={`${image}`} alt={titleText} />
                            </Box>
                          )}
                          {(titleText || paraText) && (
                            <Box className="text-box">
                              {titleText && (
                                <Typography variant="h6" className="title-text">
                                  <CircleCheckIcon />
                                  {titleText}
                                </Typography>
                              )}
                              {paraText && (
                                <Typography variant="body1" className="para-text">
                                  {paraText}
                                </Typography>
                              )}
                            </Box>
                          )}
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  <Box className="img-box">
                    <img src={`${imgPath}/vip-real-life-rewards-img.webp`} alt="Img" />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </VIPBonusWrapper>
  );
};

export default VIPBonus;
