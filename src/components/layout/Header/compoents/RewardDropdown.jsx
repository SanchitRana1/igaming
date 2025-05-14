import React, { useState } from 'react';
import { Box, MenuItem, Typography } from '@mui/material';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';
import RaceSection from '../../../Common_Sections/RaceSection';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';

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
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        classCustomMenu="rewards-dropdown-menu"
      >
        <MenuItem onClick={handleClose}>
          <RaceSection />
        </MenuItem>

        {Array.from({ length: 4 }).map((_, index) => (
          <MenuItem onClick={handleClose} key={index}>
            <Box className="rewards-box">
              <Box className="icon-box">
                <GiftBoxIcon />
              </Box>
              <Box className="text-box">
                <Typography variant="h5" className="title-text">
                  Reward Name
                </Typography>
                <Typography variant="h6" className="subtitle-text">
                  Brief details text
                </Typography>
              </Box>
              <Box className="btn-box">
                <CustomButton buttonType="primary">Claim</CustomButton>
              </Box>
            </Box>
          </MenuItem>
        ))}

        <Box className="bottom-btn-box">
          <CustomButton buttonType="tertiary" fullWidth>
            View All
          </CustomButton>
        </Box>
      </CustomMenu>
    </Box>
  );
};

export default RewardDropdown;
