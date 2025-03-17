import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CustomMenuDropdown from '../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import FilterIcon from '../../../../assets/icons/Filter';

const ProvidersFilter = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const menuItems = [
    { value: 'option1', title: 'Option 1', onClick: () => console.log('Selected Option 1') },
    { value: 'option2', title: 'Option 2', onClick: () => console.log('Selected Option 2') },
    { value: 'option3', title: 'Option 3', onClick: () => console.log('Selected Option 3') },
  ];

  return (
    <Box className="filter-box">
      <Box className="label-text-box">
        <Box className="icon-box">
          <FilterIcon />
        </Box>
        <Typography variant="h6" className="label-text">
          Filter by
        </Typography>
      </Box>
      <CustomMenuDropdown
        buttonMode="customButton"
        buttonType="tertiary"
        buttonContent="Providers"
        menuItems={menuItems}
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        onMenuItemClick={(item) => console.log('You selected:', item)}
        transformOrigin={{ horizontal: 'center', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
      />
    </Box>
  );
};

export default ProvidersFilter;
