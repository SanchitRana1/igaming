import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Box, MenuItem } from '@mui/material';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CustomMenu from '../../../../Common_UI/CustomMenu/CustomMenu';
import CaretDownIcon from '../../../../../assets/icons/Caret-Down';
import CaretUpIcon from '../../../../../assets/icons/Caret-Up';
import CustomSearchField from '../../../../Common_UI/CustomSearchField';

const CurrencyDropdown = forwardRef(
  (
    {
      buttonType = 'default',
      btnText = 'Select Option',
      startIcon,
      menuItems = [],
      onSelect = () => {},
      showSelectedText = true,
      defaultSelected = null,
      onBlur = () => {},
    },
    ref
  ) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedItem, setSelectedItem] = useState(defaultSelected);
    const open = Boolean(anchorEl);

    useEffect(() => {
      if (defaultSelected) {
        setSelectedItem(defaultSelected);
      }
    }, [defaultSelected]);

    // Expose method to parent via ref
    useImperativeHandle(ref, () => ({
      openMenu: (event) => {
        setAnchorEl(event.currentTarget);
      },
      closeMenu: () => {
        setAnchorEl(null);
      },
    }));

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
          onBlur={onBlur}
          startIcon={startIcon}
          endIcon={open ? <CaretUpIcon className="dropdown-icon" /> : <CaretDownIcon className="dropdown-icon" />}
          disableRipple
          className={`dropdown-btn ${open ? 'active' : ''}`}
        >
          <Box className="btn-inner-box">
            {selectedItem?.icon && <img src={selectedItem?.icon} alt={selectedItem?.label || ''} />}
            {showSelectedText ? selectedItem?.label || btnText : btnText}
          </Box>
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
          <Box className="search-box">
            <CustomSearchField />
          </Box>

          {menuItems.map((item, index) => (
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
          ))}
        </CustomMenu>
      </>
    );
  }
);

export default CurrencyDropdown;
