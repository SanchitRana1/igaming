/* eslint-disable template-curly-spacing */
import React, { useEffect } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
// import { useTranslation } from 'react-i18next';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import ChatMessageBubbles from './components/ChatMessageBubbles';
import ChatInputField from './components/ChatInputField';
import LiveRain from './components/LiveRain/LiveRain';
import CloseXIcon from '../../../assets/icons/Close-X';
import ChatIcon from '../../../assets/icons/Chat';
import TipInformation from './components/TipInformation/TipInformation';
import TipDistribution from './components/TipDistribution/TipDistribution';
import chatMessages from './constant';
import ChatboxWrapper from './style';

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

  const [message, setMessage] = React.useState('');
  const handleSendMessage = (msg) => {
    console.log('Message sent:', msg);
    setMessage('');
  };

  const handleReplyClick = (messageReply) => {
    console.log('Reply clicked for:', messageReply);
  };

  return (
    <ChatboxWrapper theme={theme} className={`chatbox-section ${isChatboxSidebarOpen ? 'chatbox-open' : ''}`}>
      <Box className="chatbox-wrap">
        <Box className="chatbox-header">
          <Box className="header-text-box">
            <ChatIcon />
            <Typography variant="h6" className="header-text">
              Chat
            </Typography>
          </Box>

          <Box className="close-btn-box">
            <CustomButtonIcon onClick={handleChatboxSidebarClose}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <LiveRain />

        <Box className="chatbox-body">
          <Box className="chatbox-body-inner">
            {chatMessages.map((item, index) => (
              <ChatMessageBubbles
                key={index}
                userNameText={item.userNameText}
                userIcon={item.userIcon}
                userMessageText={item.userMessageText}
                mentionText={item.mention}
                replyUserNameText={item.replyUserNameText}
                replyMessageText={item.replyMessageText}
                onReplyClick={() => handleReplyClick(item)}
              />
            ))}

            <TipDistribution />
            <TipInformation />
          </Box>
        </Box>

        <Box className="chatbox-footer">
          <ChatInputField value={message} onChange={(e) => setMessage(e.target.value)} onSend={handleSendMessage} />
        </Box>
      </Box>
    </ChatboxWrapper>
  );
};

export default ChatboxSidebar;
