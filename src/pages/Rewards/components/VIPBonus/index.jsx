import React from 'react';
import { Box, LinearProgress, Typography } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import LockIcon from '../../../../assets/icons/Lock';
import VIPBonusWrapper from './style';

const VIPBonus = () => {
  console.log();

  return (
    <VIPBonusWrapper className="vip-bonus-wrapper">
      <Box className="vip-bonus-section">
        <Box className="vip-bonus-wrap">
          <Box className="vip-bonus-box">
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="VIP Bonus" />

            <Box className="vip-bonus-grid">
              <Box className="vip-bonus-card">
                <Typography variant="h6">VIP 0</Typography>
                <Typography>0 XP / 10 XP until VIP 1</Typography>

                <LinearProgress variant="determinate" value={25} />

                <Typography variant="label" className="btn-label-text">
                  <Typography component="span">Total VIP Bonus Claimed:</Typography>
                  <Typography component="span">$0.00</Typography>
                </Typography>

                <CustomButton buttonType="secondary" fullWidth startIcon={<LockIcon />}>
                  Available at VIP 22
                </CustomButton>
              </Box>

              <Box className="vip-bonus-details-card">
                <Typography className="vip-highlight">Hit VIP 22 - Your Bonus Buffet Awaits!</Typography>
                <ul style={{ paddingLeft: '20px' }}>
                  <li>Weekly Cashback</li>
                  <li>Monthly Cashback</li>
                  <li>Sports Weekly Cashback</li>
                  <li>Recharge Boost</li>
                  <li>Taco Tuesday</li>
                </ul>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </VIPBonusWrapper>
  );
};

export default VIPBonus;
