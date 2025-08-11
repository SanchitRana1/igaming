import React, { useState } from 'react';
import { Box } from '@mui/material';
import MyBetsCard from './components/MyBetsCard';
import CustomMenuDropdown from '../../../components/Common_UI/CustomMenuDropdown/CustomMenuDropdown';

const menuItems = [
  { value: 'active', title: 'Active' },
  { value: 'settled', title: 'Settled' },
];

const MyBetsGridBox = () => {
  const [selectedItem, setSelectedItem] = useState(menuItems[0]);

  const handleMenuClick = (item) => {
    console.log('Selected menu item:', item);
  };

  return (
    <>
      <Box className="bets-type-dropdown-box">
        <CustomMenuDropdown
          buttonType="tertiary"
          buttonContent={selectedItem?.title}
          menuItems={menuItems}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          onMenuItemClick={handleMenuClick}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        />
      </Box>

      <Box className="my-bets-grid-box">
        {[...Array(6)].map((_, index) => (
          <MyBetsCard key={index} />
        ))}
      </Box>
    </>
  );
};

export default MyBetsGridBox;
