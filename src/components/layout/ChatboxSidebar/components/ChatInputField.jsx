import React from 'react';
import { InputAdornment } from '@mui/material';
import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import SendIcon from '../../../../assets/icons/Send';

const ChatInputField = ({
  id = 'chat-input',
  value,
  onChange,
  onSend,
  placeholder = 'Type your message...',
  disabled = false,
  minRows = 1,
  maxRows = 4,
  autoFocus = false,
  className = '',
  endIcon = <SendIcon />,
}) => {
  const handleSend = () => {
    if (!value?.trim()) return;
    onSend?.(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <CustomTextField
      inputType="textField"
      id={id}
      value={value}
      onChange={onChange}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      multiline
      minRows={minRows}
      maxRows={maxRows}
      autoFocus={autoFocus}
      disabled={disabled}
      classCustomTextField={className}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <CustomButtonIcon buttonType="primary" onClick={handleSend} disabled={disabled || !value?.trim()}>
              {endIcon}
            </CustomButtonIcon>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default ChatInputField;
