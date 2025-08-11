/* eslint-disable template-curly-spacing */
import React, { useState } from 'react';
import { Badge, Box, useTheme } from '@mui/material';
import Betslip from './Betslip';
import BetIcon from '../../../assets/icons/Bet';
import CloseXIcon from '../../../assets/icons/Close-X';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import CustomMenuDropdown from '../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import BetSlipWrapper from '../BetSlip/style';

const menuItems = [
  { value: 'betSlip', title: 'Bet Slip' },
  { value: 'myBets', title: 'My Bets' },
];

const Chatbox = ({ isChatBoxOpen, handleChatboxClose }) => {
  const theme = useTheme();

  const [selectedItem, setSelectedItem] = useState(menuItems[0]);

  const handleMenuClick = (item) => {
    console.log('Selected menu item:', item);
  };

  return (
    <BetSlipWrapper theme={theme} className={`bet-slip-section ${isChatBoxOpen ? 'bet-slip-open' : ''}`}>
      <Box className="bet-slip-wrap">
        <Box className="bet-slip-header">
          {/* <Box className="header-text-box">
            <BetIcon />
            <Typography variant="h6" className="header-text">
              Betslip
            </Typography>
          </Box> */}

          <CustomMenuDropdown
            buttonType="textButton"
            startIcon={<BetIcon />}
            endIcon={<Badge badgeContent={1} />}
            buttonContent={selectedItem?.title}
            menuItems={menuItems}
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
            onMenuItemClick={handleMenuClick}
            transformOrigin={{ horizontal: 'center', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
          />

          <Box className="close-btn-box">
            <CustomButtonIcon onClick={handleChatboxClose}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Betslip />
      </Box>
    </BetSlipWrapper>
  );
};

export default Chatbox;
