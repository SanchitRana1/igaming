import React from 'react';
import MenuWrapper from './style';

const CustomMenu = ({ id, anchorEl, open, onClose, transformOrigin, anchorOrigin, children, classCustomMenu }) => {
  console.log();

  return (
    <MenuWrapper
      id={id}
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      MenuListProps={{
        'aria-labelledby': 'common-menu-button',
      }}
      transformOrigin={transformOrigin}
      anchorOrigin={anchorOrigin}
      className={`custom-menu-wrapper ${classCustomMenu}`}
    >
      {children}
    </MenuWrapper>
  );
};

CustomMenu.defaultProps = {
  transformOrigin: { horizontal: 'left', vertical: 'top' },
  anchorOrigin: { horizontal: 'left', vertical: 'bottom' },
  classCustomMenu: '',
};

export default CustomMenu;
