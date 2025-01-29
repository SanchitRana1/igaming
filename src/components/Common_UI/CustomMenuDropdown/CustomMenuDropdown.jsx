import React, { useEffect, useState } from 'react';
import './CustomMenuDropdownStyle.scss';
import { Menu, MenuItem } from '@mui/material';
import CustomButton from '../CustomButton/CustomButton';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';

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
  transformOrigin = { horizontal: 'left', vertical: 'top' },
  anchorOrigin = { horizontal: 'left', vertical: 'bottom' },
  classCustomMenuDropdown = '',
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
  useEffect(() => {
    if (!selectedItem && menuItems.length > 0) {
      setSelectedItem?.(menuItems[0]);
    }
  }, [menuItems, selectedItem, setSelectedItem]);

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
      <CustomButton {...commonProps}>
        {buttonContent} <ChevronDownIcon className="dropdown-icon" />
      </CustomButton>
    );
  };

  return (
    <div className="custom-menu-dropdown-box">
      {renderButton()}
      <Menu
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
        {menuItems?.map((menuItem, index) => (
          <MenuItem
            key={menuItem?.value || index} // Fallback to index if value is not present.
            onClick={() => {
              menuItem?.onClick();
              handleClose(menuItem);
            }}
            selected={selectedItem?.value === menuItem.value}
          >
            {menuItem?.title || `Item ${index + 1}`} {/* Fallback title */}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};

CustomMenuDropdown.defaultProps = {
  buttonMode: 'default',
  buttonType: 'button',
  transformOrigin: { horizontal: 'left', vertical: 'top' },
  anchorOrigin: { horizontal: 'left', vertical: 'bottom' },
  classCustomMenuDropdown: '',
  menuItems: [],
};

export default CustomMenuDropdown;
