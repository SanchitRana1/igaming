import React, { useState, useEffect } from 'react';
import { Box, MenuItem } from '@mui/material';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CustomMenu from '../../../../Common_UI/CustomMenu/CustomMenu';
import CaretDownIcon from '../../../../../assets/icons/Caret-Down';
import CaretUpIcon from '../../../../../assets/icons/Caret-Up';
import CurrencyDropdownWrapper from './style';

const BonusDropdown = ({
  buttonType = 'default',
  btnText = 'Select Option',
  startIcon,
  // menuItems = [],
  // onSelect = () => {},
  showSelectedText = true,
  defaultSelected = null,
  onBlur = () => {},
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedItem, setSelectedItem] = useState(defaultSelected);
  const open = Boolean(anchorEl);

  useEffect(() => {
    if (defaultSelected) {
      setSelectedItem(defaultSelected);
    }
  }, [defaultSelected]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // const handleItemClick = (item) => {
  //   setSelectedItem(item);
  //   onSelect(item);
  //   handleClose();
  // };

  return (
    <CurrencyDropdownWrapper className="currency-dropdown-wrapper">
      <CustomButton
        buttonType={buttonType}
        onClick={handleOpen}
        onBlur={onBlur}
        startIcon={startIcon}
        endIcon={open ? <CaretUpIcon className="dropdown-icon" /> : <CaretDownIcon className="dropdown-icon" />}
        disableRipple
        className={`dropdown-btn ${open ? 'active' : ''} `}
      >
        <Box className="btn-inner-box">
          {selectedItem?.icon && <img src={selectedItem?.icon} alt={selectedItem?.label || ''} />}
          {showSelectedText ? selectedItem?.label || btnText : btnText}
        </Box>
      </CustomButton>

      <CustomMenu
        id="bonus-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        classCustomMenu="bonus-dropdown-menu"
      >
        {/* {menuItems.map((item, index) => (
          <MenuItem
            key={index}
            onClick={() => handleItemClick(item)}
            className={selectedItem?.value === item.value ? 'active' : ''}
          >
            <>
              {item?.icon && <img src={item?.icon} alt={item?.label || ''} />}
              {item.label}
            </>
          </MenuItem>
        ))} */}
        <MenuItem> 120% Bonus + 100 free spins in Casino </MenuItem>
        <MenuItem> 150% Bonus without any spins in Casino </MenuItem>
        <MenuItem> No Bonus </MenuItem>
      </CustomMenu>
    </CurrencyDropdownWrapper>
  );
};

export default BonusDropdown;
