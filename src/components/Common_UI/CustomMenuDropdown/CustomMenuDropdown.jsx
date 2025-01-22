import React from 'react';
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
  onMenuItemClick,
  transformOrigin = { horizontal: 'left', vertical: 'top' },
  anchorOrigin = { horizontal: 'left', vertical: 'bottom' },
  classCustomMenuDropdown,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (menuItem) => {
    setAnchorEl(null);
    if (menuItem && onMenuItemClick) {
      onMenuItemClick(menuItem);
    }
  };

  const renderButton = () => {
    console.log(buttonType, 'buttonType');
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
    <div className='custom-menu-dropdown-box'>
      {renderButton()}
      <Menu
        id="common-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose()}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={transformOrigin}
        anchorOrigin={anchorOrigin}
        className={`custom-menu-dropdown ${classCustomMenuDropdown}`}
      >
        {menuItems.map((menuItem) => (
          <MenuItem key={menuItem} onClick={() => handleClose(menuItem)}>
            {menuItem}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};

export default CustomMenuDropdown;
