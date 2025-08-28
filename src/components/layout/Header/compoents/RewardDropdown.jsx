import React, { useState } from 'react';
import { Box, MenuItem, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import RewardInstantIcon from '../../../../assets/icons/Reward-Instant';
import RewardDailyIcon from '../../../../assets/icons/Reward-Daily';
import RewardWeeklyIcon from '../../../../assets/icons/Reward-Weekly';
import RewardMonthlyIcon from '../../../../assets/icons/Reward-Monthly';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';
import RaceSection from '../../../Common_Sections/RaceSection';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import CustomTooltip from '../../../Common_UI/CustomTooltip';

const bonusesType = [
  {
    titleText: 'Daily Reload',
    paraText: 'Pending: $0.00',
    icon: <RewardDailyIcon />,
  },
  {
    titleText: 'Instant Rakeback',
    paraText: 'Pending: $0.00',
    icon: <RewardInstantIcon />,
  },
  {
    titleText: 'Daily Bonus',
    paraText: 'Pending: $0.00',
    icon: <RewardDailyIcon />,
  },
  {
    titleText: 'Weekly Bonus',
    paraText: 'Pending: $0.00',
    icon: <RewardWeeklyIcon />,
  },
  {
    titleText: 'Monthly Bonus',
    paraText: 'Pending: $0.00',
    icon: <RewardMonthlyIcon />,
  },
];

const RewardDropdown = () => {
  const { t } = useTranslation();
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
      <CustomTooltip placement="bottom" title={t('Rewards')}>
        <CustomButtonIcon onClick={handleClick}>
          <GiftBoxIcon />
        </CustomButtonIcon>
      </CustomTooltip>

      <CustomMenu
        id="common-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        classCustomMenu="rewards-dropdown-menu"
      >
        <MenuItem onClick={handleClose}>
          {/* <RaceSection /> */}
          <RaceSection customText="XP Leaderboard" />
        </MenuItem>

        {bonusesType.map(({ titleText, paraText, image, icon }) => (
          <MenuItem onClick={handleClose} key={titleText}>
            <Box className="rewards-box">
              <Box className="icon-box">{image ? <img src={image} alt={titleText} /> : icon}</Box>
              <Box className="text-box">
                {titleText && (
                  <Typography variant="h5" className="title-text" style={{ fontWeight: 700 }}>
                    {titleText}
                  </Typography>
                )}
                {paraText && (
                  <Typography variant="h6" className="subtitle-text" style={{ fontWeight: 600 }}>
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
