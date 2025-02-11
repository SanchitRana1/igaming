import React from 'react';
import MenuWrapper from './style';

const CustomMenu = ({
  className,
  id,
  anchorEl,
  open,
  onClose,
  MenuListProps,
  transformOrigin,
  anchorOrigin,
  children,
}) => {
  console.log();

  return (
    <MenuWrapper
      id={id}
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      MenuListProps={MenuListProps}
      transformOrigin={transformOrigin}
      anchorOrigin={anchorOrigin}
      className={`custom-menu-wrapper ${className}`}
    >
      {children}
    </MenuWrapper>
  );
};

export default CustomMenu;
