/* eslint-disable template-curly-spacing */
import React, { useEffect } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
// import { useTranslation } from 'react-i18next';
import CloseXIcon from '../../../assets/icons/Close-X';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import ChatboxWrapper from './style';
import ChatIcon from '../../../assets/icons/Chat';

const ChatboxSidebar = ({ isChatboxSidebarOpen, handleChatboxSidebarClose }) => {
  // const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Apply/remove overflow hidden on body when mobile + ChatboxSidebar open
  useEffect(() => {
    if (isMobile && isChatboxSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobile, isChatboxSidebarOpen]);

  return (
    <ChatboxWrapper theme={theme} className={`chatbox-section ${isChatboxSidebarOpen ? 'chatbox-open' : ''}`}>
      <Box className="chatbox-wrap">
        <Box className="chatbox-header">
          <Box className="header-text-box">
            <ChatIcon />
            <Typography variant="h6" className="header-text">
              Chatbox
            </Typography>
          </Box>

          <Box className="close-btn-box">
            <CustomButtonIcon onClick={handleChatboxSidebarClose}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Box className="chatbox-body">
          <Box className="chatbox-body-inner">chatbox-body</Box>
        </Box>

        <Box className="chatbox-footer">chatbox-footer</Box>
      </Box>
    </ChatboxWrapper>
  );
};

export default ChatboxSidebar;
