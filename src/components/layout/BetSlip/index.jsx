import React, { useEffect, useState, useMemo } from 'react';
import { Badge, Box, Divider, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../assets/icons/Close-X';
import BetIcon from '../../../assets/icons/Bet';
import BetSlipCard from './components/BetSlipCard/BetSlipCard';
import CustomButtonTabs from '../../Common_UI/CustomButtonTabs/CustomButtonTabs';
import CustomMenuDropdown from '../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import BetSlipWrapper from './style';

const BetSlip = ({ isBetSlipSidebarOpen, setIsBetSlipSidebarOpen }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { bets } = useSelector((state) => state.sportsbook.betslip);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const menuItems = useMemo(() => {
    const items = [{ value: 'betSlip', title: 'Bet Slip' }];
    if (isLoggedIn) {
      items.push({ value: 'myBets', title: 'My Bets' });
    }
    return items;
  }, [isLoggedIn]);

  const [selectedItem, setSelectedItem] = useState(menuItems[0]);

  const handleMenuClick = (item) => {
    setSelectedItem(item);
  };
  useEffect(() => {
    if (!menuItems.find((item) => item.value === selectedItem?.value)) {
      setSelectedItem(menuItems[0]);
    }
  }, [menuItems, selectedItem]);

  const [buttonTabIndex, setButtonTabIndex] = useState(0);

  const tabs = [{ label: 'Single' }, { label: 'Multi' }];

  const handleTabChange = (event, newValue) => {
    setButtonTabIndex(newValue);
  };

  const handleClickBetSlipSidebarOpen = () => {
    setIsBetSlipSidebarOpen(!isBetSlipSidebarOpen);
  };

  // Apply/remove overflow hidden on body when mobile + chatbox open
  useEffect(() => {
    if (isMobile && isBetSlipSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobile, isBetSlipSidebarOpen]);

  return (
    <BetSlipWrapper theme={theme} className={`bet-slip-section ${isBetSlipSidebarOpen ? 'bet-slip-open' : ''}`}>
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
            endIcon={<Badge badgeContent={bets?.length || 0} />}
            buttonContent={selectedItem?.title}
            menuItems={menuItems}
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
            onMenuItemClick={handleMenuClick}
            transformOrigin={{ horizontal: 'center', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
          />

          <Box className="close-btn-box">
            <CustomButtonIcon onClick={handleClickBetSlipSidebarOpen}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Box className="bet-slip-sub-header">
          <Box className="btn-tabs-box">
            <CustomButtonTabs tabs={tabs} defaultValue={buttonTabIndex} onChange={handleTabChange} useButtonTabs />
          </Box>

          <Divider />

          <Box className="clear-btn-box">
            <CustomButton buttonType="textButton">Clear All</CustomButton>
          </Box>
        </Box>

        <Box className="bet-slip-body">
          <Box className="bet-slip-body-inner">
            <BetSlipCard />
          </Box>
        </Box>

        <Box className="bet-slip-footer">
          <Box className="bet-place-list-text-wrap">
            <Box className="text-box">
              <Typography component="span" className="text-left">
                Total Stake
              </Typography>
              <Typography component="span" className="text-right">
                0.00000 <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography component="span" className="text-left">
                Est. Payout
              </Typography>
              <Typography component="span" className="text-right">
                0.00000 <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />
              </Typography>
            </Box>
          </Box>

          <CustomButton buttonType="primary" fullWidth>
            Place Bet
          </CustomButton>
        </Box>
      </Box>
    </BetSlipWrapper>
  );
};

export default BetSlip;
