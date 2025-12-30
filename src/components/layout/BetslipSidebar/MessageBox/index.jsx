import React from 'react';
// import { MessageBoxWrapper } from '../style';
import Messages from './Messages';
import ChatInputField from './ChatInputField';

const MessageBox = ({ isChatExpandToggled }) => (
  <>
    <Messages isChatExpandToggled={isChatExpandToggled} />
    <ChatInputField />
  </>
);

export default MessageBox;
