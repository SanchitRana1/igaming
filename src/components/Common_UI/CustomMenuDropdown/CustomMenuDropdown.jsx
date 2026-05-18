import React, { useState } from 'react';
import { Box, MenuItem, Typography } from '@mui/material';
import CustomButton from '../CustomButton/CustomButton';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';
import { MenuDropdownWrapper, DropdownWrapper } from './style';

const CustomMenuDropdown = ({
  buttonMode,
  buttonType,
  startIcon,
  endIcon,
  buttonContent,
  menuItems,
  selectedItem,
  onMenuItemClick,
  setSelectedItem,
  transformOrigin,
  anchorOrigin,
  classCustomMenuDropdownBox = '',
  classCustomMenuDropdown = '',
  disabled,
  showCheckbox = false,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (menuItem) => {
    setAnchorEl(null);
    if (menuItem) {
      setSelectedItem?.(menuItem);
      onMenuItemClick?.(menuItem);
    }
  };
  const handleSelect = (menuItem) => {
    if (menuItem) {
      if (menuItem?.onClick) {
        menuItem?.onClick();
        handleClose();
        return;
      }
      setSelectedItem?.(menuItem);
      onMenuItemClick?.(menuItem);
    }
    handleClose();
  };
  // useEffect(() => {
  //   if (!selectedItem && menuItems.length > 0) {
  //     setSelectedItem?.(menuItems[0]);
  //   }
  // }, [menuItems, selectedItem, setSelectedItem]);

  const renderButton = () => {
    const commonProps = {
      id: 'common-menu-button',
      'aria-controls': open ? 'common-menu' : undefined,
      'aria-haspopup': 'true',
      'aria-expanded': open ? 'true' : undefined,
      onClick: handleClick,
      buttonType,
      startIcon,
      endIcon,
    };

    return buttonMode === 'customButtonIcon' ? (
      <CustomButtonIcon {...commonProps}>{buttonContent}</CustomButtonIcon>
    ) : (
      <CustomButton {...commonProps} disabled={disabled}>
        {buttonContent} <ChevronDownIcon className="dropdown-icon" />
      </CustomButton>
    );
  };

  return (
    <DropdownWrapper className={`custom-menu-dropdown-box ${classCustomMenuDropdownBox}`}>
      {renderButton()}
      <MenuDropdownWrapper
        id="common-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={transformOrigin}
        anchorOrigin={anchorOrigin}
        className={`custom-menu-dropdown ${classCustomMenuDropdown}`}
      >
        {menuItems?.map((menuItem, index) => {
          const isSelected = selectedItem?.value === menuItem.value;
          return (
            <MenuItem key={menuItem?.value || index} onClick={() => handleSelect(menuItem)} selected={isSelected}>
              {showCheckbox && (
                <Box className={`checkbox-indicator ${isSelected ? 'checked' : ''}`} aria-hidden="true" />
              )}
              {menuItem?.img && (
                <Box className="icon-box">
                  <img src={menuItem.img || ''} alt="Currency" />
                </Box>
              )}
              {menuItem?.icon && <Box className="icon-box">{menuItem.icon || ''}</Box>}
              <Typography component="span">{menuItem?.title || `Item ${index + 1}`}</Typography> {/* Fallback title */}
            </MenuItem>
          );
        })}
      </MenuDropdownWrapper>
    </DropdownWrapper>
  );
};

CustomMenuDropdown.defaultProps = {
  buttonMode: 'default',
  buttonType: 'button',
  transformOrigin: { horizontal: 'left', vertical: 'top' },
  anchorOrigin: { horizontal: 'left', vertical: 'bottom' },
  classCustomMenuDropdown: '',
  menuItems: [],
  showCheckbox: false,
};

export default CustomMenuDropdown;
