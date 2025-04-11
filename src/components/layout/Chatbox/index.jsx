/* eslint-disable template-curly-spacing */
import React, { useState } from 'react';
import { Badge, Box, Fab, IconButton, Tab, Tabs, Zoom } from '@mui/material';
import { useSelector } from 'react-redux';
import { ChatboxWrapper } from './style';
// import { ChatIcon, CloseXIcon, SettingIcon, TicketIcon, ToggleMenuIcon } from '../../../assets/icons';
import MessageBox from './MessageBox';
import Betslip from './Betslip';
import useHandleChatbox from './hooks/useHandleChatbox';

const CustomTabPanel = (props) => {
  const { children, value, index } = props;

  return value === index ? (
    <Box
      role="tabpanel"
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      className="tab-content-wrap"
    >
      <Box height="100%">{children}</Box>
    </Box>
  ) : null;
};

const Chatbox = () => {
  const userData = useSelector((state) => state.user.userData);
  const { isChatBoxOpen, unseenMsg, value, handleChatboxOpen, handleChatboxClose, handleChange, handleSettingsModal } =
    useHandleChatbox();

  const [isChatExpandToggled, setIsChatExpandToggled] = useState(false);
  const handleToggle = () => {
    setIsChatExpandToggled((prevIsChatExpandToggled) => !prevIsChatExpandToggled);
  };

  return (
    <ChatboxWrapper>
      <Fab onClick={handleChatboxOpen}>
        <Badge badgeContent={userData?.chatNotification ? unseenMsg : 0}>Chat </Badge>
      </Fab>

      {isChatBoxOpen && (
        <Box className={`chatbox-wrap ${isChatExpandToggled ? 'chatbox-expand' : ''}`}>
          <Box className="tabs-nav-wrap">
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
              <Tab
                label={userData?.chatNotification ? <Badge badgeContent={unseenMsg || 0}>ChatIcon</Badge> : 'ChatIcon'}
              />
              <Tab label="Ticket" />
            </Tabs>
          </Box>

          <CustomTabPanel value={value} index={0}>
            <MessageBox isChatExpandToggled={isChatExpandToggled} />
          </CustomTabPanel>

          <CustomTabPanel value={value} index={1}>
            <Betslip />
          </CustomTabPanel>

          <Zoom in={value === 1} unmountOnExit mountOnEnter>
            <IconButton onClick={handleSettingsModal} className="setting-btn">
              S{' '}
            </IconButton>
          </Zoom>

          <IconButton className="toggle-btn" onClick={handleToggle}>
            T{' '}
          </IconButton>

          <IconButton className="close-btn" onClick={handleChatboxClose}>
            C{' '}
          </IconButton>
        </Box>
      )}
    </ChatboxWrapper>
  );
};

export default Chatbox;
