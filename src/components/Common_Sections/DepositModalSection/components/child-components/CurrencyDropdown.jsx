import React, { useState, useEffect } from 'react';
import { MenuItem } from '@mui/material';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CustomMenu from '../../../../Common_UI/CustomMenu/CustomMenu';
import CaretDownIcon from '../../../../../assets/icons/Caret-Down';
import CaretUpIcon from '../../../../../assets/icons/Caret-Up';

const CurrencyDropdown = ({
  buttonType = 'default',
  btnText = 'Select Option',
  startIcon,
  menuItems = [],
  onSelect = () => {},
  showSelectedText = true,
  defaultSelected = null,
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

  const handleItemClick = (item) => {
    setSelectedItem(item);
    onSelect(item);
    handleClose();
  };

  return (
    <>
      <CustomButton
        buttonType={buttonType}
        onClick={handleOpen}
        startIcon={startIcon}
        endIcon={open ? <CaretUpIcon className="dropdown-icon" /> : <CaretDownIcon className="dropdown-icon" />}
        disableRipple
        className={`dropdown-btn ${open ? 'active' : ''}`}
      >
        {showSelectedText ? selectedItem?.label || btnText : btnText}
      </CustomButton>

      <CustomMenu
        id="currency-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        classCustomMenu="currency-dropdown-menu"
      >
        {menuItems.map((item, index) => (
          <MenuItem
            key={index}
            onClick={() => handleItemClick(item)}
            className={selectedItem?.value === item.value ? 'active' : ''}
          >
            {item.label}
          </MenuItem>
        ))}
      </CustomMenu>
    </>
  );
};

export default CurrencyDropdown;
