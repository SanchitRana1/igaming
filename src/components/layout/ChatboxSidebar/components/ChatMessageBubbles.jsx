import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import ReplyIcon from '../../../../assets/icons/Reply';

const ChatMessageBubbles = ({
  userNameText,
  userIcon,
  userMessageText,
  mentionText,
  replyMessageText,
  replyUserNameText,
  onReplyClick,
}) => {
  console.log();

  return (
    <Box className="chat-message-bubble">
      <Box className="chat-message-box">
        {/* User icon + name */}
        <Box className="user-box">
          <Box className="user-icon-box">
            <img src={userIcon} alt={userNameText} />
          </Box>

          <Typography variant="h6" className="user-name-text">
            {userNameText}:
          </Typography>

          <CustomButtonIcon className="reply-btn" onClick={onReplyClick}>
            <ReplyIcon />
          </CustomButtonIcon>
        </Box>

        {/* Reply message (optional) */}
        {replyMessageText && (
          <Box className="reply-chat-message-box">
            <Typography variant="h6" className="reply-user-name-text">
              {replyUserNameText}:
            </Typography>{' '}
            <Typography variant="body1" className="reply-message-text">
              {replyMessageText}
            </Typography>
          </Box>
        )}

        {/* Main message */}
        <Box className="chat-message-text-box">
          <Box className="user-chat-message-box">
            <Typography variant="body1" className="message-text">
              {userMessageText}
            </Typography>{' '}
            {mentionText && (
              <Typography variant="h6" className="mention-text">
                @{mentionText}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default React.memo(ChatMessageBubbles);
