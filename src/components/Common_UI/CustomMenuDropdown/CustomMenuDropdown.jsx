import React, { useState } from 'react';
import { Box, MenuItem } from '@mui/material';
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
  const handleSelect = (menuItem) => {
    if (menuItem) {
      if (menuItem?.onClick) {
        menuItem?.onClick();
        handleClose();
        return;
      }
      setSelectedItem?.(menuItem);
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
      <CustomButton {...commonProps}>
        {buttonContent}{' '}
        <ChevronDownIcon
          className="dropdown-icon"
          sx={{
            width: '0.625rem !important',
            height: '0.625rem !important',
            fill: 'var(--coolGrey-1000) !important',
            marginLeft: '0.625rem !important',
            transition: '200ms all ease-in-out !important',
          }}
        />
      </CustomButton>
    );
  };

  return (
    <DropdownWrapper className="custom-menu-dropdown-box">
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
        {menuItems?.map((menuItem, index) => (
          <MenuItem
            key={menuItem?.value || index}
            onClick={() => handleSelect(menuItem)}
            selected={selectedItem?.value === menuItem.value}
            sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
          >
            {menuItem?.icon && (
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={menuItem.icon || ''}
                  alt="Currency"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: 20,
                  }}
                />
              </Box>
            )}
            <span>{menuItem?.title || `Item ${index + 1}`}</span> {/* Fallback title */}
          </MenuItem>
        ))}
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
};

export default CustomMenuDropdown;
