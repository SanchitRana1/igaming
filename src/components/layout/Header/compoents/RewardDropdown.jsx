import React, { useState } from 'react';
import { Box, MenuItem, Typography } from '@mui/material';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import RewardInstantIcon from '../../../../assets/icons/Reward-Instant';
import RewardDailyIcon from '../../../../assets/icons/Reward-Daily';
import RewardWeeklyIcon from '../../../../assets/icons/Reward-Weekly';
import RewardMonthlyIcon from '../../../../assets/icons/Reward-Monthly';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';
import RaceSection from '../../../Common_Sections/RaceSection';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';

const bonusesType = [
  {
    titleText: 'Daily Reward',
    paraText: 'Pending: $0.00',
    icon: <RewardDailyIcon />,
  },
  {
    titleText: 'Instant Rakeback',
    paraText: 'Pending: $0.00',
    icon: <RewardInstantIcon />,
  },
  {
    titleText: 'Daily Rakeback',
    paraText: 'Pending: $0.00',
    icon: <RewardDailyIcon />,
  },
  {
    titleText: 'Weekly Rakeback',
    paraText: 'Pending: $0.00',
    icon: <RewardWeeklyIcon />,
  },
  {
    titleText: 'Monthly Cashback',
    paraText: 'Pending: $0.00',
    icon: <RewardMonthlyIcon />,
  },
];

const RewardDropdown = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box className="rewards-dropdown-box">
      <CustomButtonIcon onClick={handleClick}>
        <GiftBoxIcon />
      </CustomButtonIcon>
      <CustomMenu
        id="common-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={{ horizontal: 'center', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
        classCustomMenu="rewards-dropdown-menu"
      >
        <MenuItem onClick={handleClose}>
          <RaceSection />
        </MenuItem>

        {bonusesType.map(({ titleText, paraText, image, icon }) => (
          <MenuItem onClick={handleClose} key={titleText}>
            <Box className="rewards-box">
              <Box className="icon-box">{image ? <img src={image} alt={titleText} /> : icon}</Box>
              <Box className="text-box">
                {titleText && (
                  <Typography variant="h5" className="title-text">
                    {titleText}
                  </Typography>
                )}
                {paraText && (
                  <Typography variant="h6" className="subtitle-text">
                    {paraText}
                  </Typography>
                )}
              </Box>
              <Box className="btn-box">
                <CustomButton buttonType="primary">Claim</CustomButton>
              </Box>
            </Box>
          </MenuItem>
        ))}

        <Box className="bottom-btn-box">
          <CustomButton buttonType="tertiary" fullWidth>
            View All Rewards
          </CustomButton>
        </Box>
      </CustomMenu>
    </Box>
  );
};

export default RewardDropdown;
