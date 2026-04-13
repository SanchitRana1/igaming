/* eslint-disable template-curly-spacing */
import React, { useEffect, useState, useMemo } from 'react';
import { Badge, Box, Tooltip, useMediaQuery, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Betslip from './Betslip';
import BetIcon from '../../../assets/icons/Bet';
import CloseXIcon from '../../../assets/icons/Close-X';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import CustomMenuDropdown from '../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import BetSlipWrapper from '../BetSlip/style';
import SettingIcon from '../../../assets/icons/Setting';
import { toggleBetslipSettings } from '../../../redux-saga/UI/UI.redux';
import { setQuickBet } from '../../../redux-saga/sportsbook/betslip/betslip.redux';
import CustomTextField from '../../Common_UI/CustomTextField/CustomTextField';
import LighteningIcon from '../../../assets/icons/Lightening';

const Chatbox = ({ isChatBoxOpen, handleChatboxClose }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { bets } = useSelector((state) => state.sportsbook.betslip);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const quickBet = useSelector((state) => state.sportsbook.betslip.quickBet);
  // const { selectedLanguageIndex } = useSelector((state) => state.user);
  const dispatch = useDispatch();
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

  // Apply/remove overflow hidden on body when mobile + chatbox open
  useEffect(() => {
    if (isMobile && isChatBoxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobile, isChatBoxOpen]);

  //   const toggleModal = () => {
  //   dispatch(toggleBetslipSettings());
  // };

  const handleSettingsIconClick = () => {
    dispatch(toggleBetslipSettings());
  };

  const handleQuickBetToggle = () => {
    dispatch(setQuickBet(!quickBet));
  };

  useEffect(() => {
    if (bets?.length > 0) {
      setSelectedItem({ value: 'betSlip', title: t('betSlip') });
    }
  }, [bets?.length, t]);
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
            endIcon={bets?.length > 0 && <Badge badgeContent={bets?.length} />}
            buttonContent={selectedItem?.title || t('betSlip')}
            menuItems={menuItems}
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
            onMenuItemClick={handleMenuClick}
            transformOrigin={{ horizontal: 'center', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
            disabled={quickBet}
          />

          <Box className="close-btn-box">
            {isLoggedIn ? (
              <CustomButtonIcon onClick={handleSettingsIconClick}>
                <SettingIcon />
              </CustomButtonIcon>
            ) : null}

            <CustomTextField
              noMargin
              className="switch"
              inputType="switchField"
              // labelPlacement="end"
              // switchLabel='Quick bet'
              switchLabel={
                <Tooltip
                  // title={t('quickBet')}
                  title={<Box sx={{ fontWeight: 500 }}>{t('quickBet')}</Box>}
                  placement="bottom"
                >
                  <Box
                    sx={{
                      // display: 'flex',
                      // alignItems: 'center',
                      svg: {
                        width: 20,
                        height: 20,
                      },
                      color: quickBet ? theme.palette.secondary.main : theme.palette.white.main,
                    }}
                  >
                    <LighteningIcon />
                  </Box>
                </Tooltip>
              }
              labelPlacement="start"
              onChange={handleQuickBetToggle}
              switchChecked={!!quickBet}
            />
            {/* </CustomButtonIcon> */}
            <CustomButtonIcon onClick={handleChatboxClose}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Betslip selectedTab={selectedItem?.value} />
      </Box>
    </BetSlipWrapper>
  );
};

export default Chatbox;
