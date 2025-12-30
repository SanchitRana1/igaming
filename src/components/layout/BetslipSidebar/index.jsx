/* eslint-disable template-curly-spacing */
import React, { useEffect, useState, useMemo } from 'react';
import { Badge, Box, useMediaQuery, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Betslip from './Betslip';
import BetIcon from '../../../assets/icons/Bet';
import CloseXIcon from '../../../assets/icons/Close-X';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import CustomMenuDropdown from '../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import BetSlipWrapper from './style';

const BetslipSidebar = ({ isBetslipSidebarOpen, handleBetslipSidebarClose }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { bets } = useSelector((state) => state.sportsbook.betslip);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const menuItems = useMemo(() => {
    const items = [{ value: 'betSlip', title: t('betSlip') }];
    if (isLoggedIn) {
      items.push({ value: 'myBets', title: t('myBets') });
    }
    return items;
  }, [isLoggedIn, t]);
  const [selectedItem, setSelectedItem] = useState(menuItems[0]);
  const handleMenuClick = (item) => {
    setSelectedItem(item);
  };
  useEffect(() => {
    if (!menuItems.find((item) => item.value === selectedItem?.value)) {
      setSelectedItem(menuItems[0]);
    }
  }, [menuItems, selectedItem]);

  // Apply/remove overflow hidden on body when mobile + BetslipSidebar open
  useEffect(() => {
    if (isMobile && isBetslipSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobile, isBetslipSidebarOpen]);

  useEffect(() => {
    if (bets?.length > 0) {
      setSelectedItem({ value: 'betSlip', title: t('betSlip') });
    }
  }, [bets?.length, t]);
  return (
    <BetSlipWrapper theme={theme} className={`bet-slip-section ${isBetslipSidebarOpen ? 'bet-slip-open' : ''}`}>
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
            endIcon={bets?.length > 0 && <Badge badgeContent={bets?.length} />}
            buttonContent={selectedItem?.title}
            menuItems={menuItems}
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
            onMenuItemClick={handleMenuClick}
            transformOrigin={{ horizontal: 'center', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
          />

          <Box className="close-btn-box">
            <CustomButtonIcon onClick={handleBetslipSidebarClose}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Betslip selectedTab={selectedItem?.value} />
      </Box>
    </BetSlipWrapper>
  );
};

export default BetslipSidebar;
