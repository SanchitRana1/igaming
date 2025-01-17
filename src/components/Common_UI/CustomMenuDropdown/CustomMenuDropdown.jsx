import React from 'react';
import "./CustomMenuDropdownStyle.scss"
import PropTypes from 'prop-types';
import { Menu, MenuItem } from '@mui/material';
import CustomButton from '../CustomButton/CustomButton';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';

const CustomMenuDropdown = ({
  buttonType,
  buttonContent,
  menuItems,
  onMenuItemClick,
  transformOrigin = { horizontal: 'left', vertical: 'top' },
  anchorOrigin = { horizontal: 'left', vertical: 'bottom' },
  classCustomMenuDropdown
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
    const commonProps = {
      id: 'common-menu-button',
      'aria-controls': open ? 'common-menu' : undefined,
      'aria-haspopup': 'true',
      'aria-expanded': open ? 'true' : undefined,
      onClick: handleClick,
    };

    return buttonType === 'customButtonIcon' ? (
      <CustomButtonIcon {...commonProps}>{buttonContent}</CustomButtonIcon>
    ) : (
      <CustomButton {...commonProps}>{buttonContent}</CustomButton>
    );
  };

  return (
    <div>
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
        {menuItems.map((menuItem, index) => (
          <MenuItem key={index} onClick={() => handleClose(menuItem)}>
            {menuItem}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};

CustomMenuDropdown.propTypes = {
  buttonType: PropTypes.oneOf(['customButton', 'customButtonIcon']),
  buttonContent: PropTypes.node.isRequired,
  menuItems: PropTypes.arrayOf(PropTypes.string).isRequired,
  onMenuItemClick: PropTypes.func,
  transformOrigin: PropTypes.shape({
    horizontal: PropTypes.string,
    vertical: PropTypes.string,
  }),
  anchorOrigin: PropTypes.shape({
    horizontal: PropTypes.string,
    vertical: PropTypes.string,
  }),
};

CustomMenuDropdown.defaultProps = {
  buttonType: 'customButton',
  onMenuItemClick: null,
  transformOrigin: { horizontal: 'left', vertical: 'top' },
  anchorOrigin: { horizontal: 'left', vertical: 'bottom' },
};

export default CustomMenuDropdown;
