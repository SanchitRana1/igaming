import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CustomMenuDropdown from '../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import FilterIcon from '../../../../assets/icons/Filter';

const PopularFilter = ({
  labelText = 'Sort by',
  buttonContent = 'Popular',
  menuItems = [],
  onSelect = () => {},
  defaultSelected = null,
}) => {
  const [selectedItem, setSelectedItem] = useState(defaultSelected);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    onSelect(item.value);
    item?.onClick?.();
  };
  return (
    <Box className="filter-box">
      {labelText && (
        <Box className="label-text-box">
          <Box className="icon-box">
            <FilterIcon />
          </Box>
          <Typography variant="h6" className="label-text">
            {labelText}
          </Typography>
        </Box>
      )}
      <CustomMenuDropdown
        buttonMode="customButton"
        buttonType="tertiary"
        buttonContent={selectedItem?.title || buttonContent}
        menuItems={menuItems}
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        onMenuItemClick={handleItemClick}
        transformOrigin={{ horizontal: 'center', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
        classCustomMenuDropdownBox="popular-filter-box"
      />
    </Box>
  );
};

export default PopularFilter;
