/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable react/jsx-curly-brace-presence */
import React from 'react';
import { Box, FormControl, IconButton, Popper, Typography } from '@mui/material';
import EmojiPicker from 'emoji-picker-react';
import { MentionsInput, Mention } from 'react-mentions';
// import { CloseXIcon, ImageIcon, SendIcon } from '../../../../assets/icons';
// import { CloseXIcon, SendIcon } from '../../../../assets/icons';

import usePostMessage from './hooks/usePostMessage';
// import { ImagePreviewWrapper, UserListLoader } from '../style';
// import { UserListLoader } from '../style';

// import { ACCEPTED_LIVE_CHAT_FILE_FORMATS } from '../../../../constants';
import Addons from './Addons';

const ChatInputField = () => {
  const {
    handleSendMessage,
    message,
    showEmojiPickerr,
    inputRef,
    // fileInputRef,
    onEmojiClick,
    // handleFileUpload,
    // handleFileIconClick,
    // handleClearClick,
    // preview,
    // file,
    handleMessageInput,
    handleKeyDownForInput,
    isMessageSendingInProgress,
    fetchData,
    id,
    handleClick,
    open,
    anchorEl,
    fetchUserLoading,
    setFetchUserLoading,
    placeholder,
    fieldDisable,
  } = usePostMessage();

  return (
    <Box className="chat-input-wrap">
      <Popper
        className="emoji-popper"
        id={id}
        open={isMessageSendingInProgress ? false : open}
        anchorEl={anchorEl}
        placement="top-start"
        modifiers={[
          {
            name: 'arrow',
            enabled: true,
            options: {
              element: anchorEl,
            },
          },
        ]}
      >
        <IconButton className="popper-close-btn" aria-label="close" onClick={handleClick}>
          Close{' '}
        </IconButton>
        <EmojiPicker
          open={isMessageSendingInProgress ? false : showEmojiPickerr}
          lazyLoadEmojis
          skinTonesDisabled
          theme="dark"
          disableAutoFocus
          previewConfig={{
            showPreview: false,
            showSuggested: false,
            showFrequent: false,
          }}
          onEmojiClick={onEmojiClick}
          disabled={fieldDisable}
        />
      </Popper>
      {/* {preview && (
        <ImagePreviewWrapper>
          <IconButton className="img-close-btn" onClick={handleClearClick}>
            <CloseXIcon />
          </IconButton>
          {file ? (
            <Box className="img-preview-box">
              <img
                src={preview}
                alt="Preview"
                onError={(event) => {
                  if (!event?.target?.src.includes('sample-document')) {
                    const newSrc = '/assets/images/stock-images/file-icon.svg';
                    event.target.setAttribute('src', newSrc);
                  }
                }}
              />
            </Box>
          ) : (
            ''
          )}
        </ImagePreviewWrapper>
      )} */}

      <FormControl>
        <MentionsInput
          placeholder={placeholder}
          value={message}
          onKeyDown={handleKeyDownForInput}
          onChange={handleMessageInput}
          a11ySuggestionsListLabel="Suggested mentions"
          key="message"
          inputRef={inputRef}
          className="chat-input"
          forceSuggestionsAboveCursor
          disabled={fieldDisable}
        >
          <Mention
            trigger="@"
            data={(search, callback) => {
              setFetchUserLoading(true);
              return fetchData(search, callback);
            }}
            displayTransform={(_id, display) => `@${display} `}
          />
        </MentionsInput>
        <IconButton className="input-field-btn emoji-btn" onClick={handleClick}>
          <img src="/assets/images/stock-images/smiley.png" alt="Smiley Icon" />
        </IconButton>
        {/* <IconButton
          disabled={isMessageSendingInProgress}
          className="input-field-btn img-upload-btn"
          onClick={() => handleFileIconClick()}
        >
          <ImageIcon />
          <input
            ref={fileInputRef}
            accept={ACCEPTED_LIVE_CHAT_FILE_FORMATS.join(',')}
            id="icon-button-file"
            name="icon-button-file"
            type="file"
            style={{ display: 'none' }}
            onChange={(e) => handleFileUpload(e)}
          />
        </IconButton> */}

        <IconButton
          disabled={isMessageSendingInProgress || fieldDisable}
          className="input-field-btn send-btn"
          onClick={() => handleSendMessage()}
        >
          SendIcon {/* {isMessageSendingInProgress ? <CircularProgress /> : <SendIcon />} */}
        </IconButton>
      </FormControl>

      <Box className="bottom-nav-box">
        <Addons />
        {fetchUserLoading && <>fdf</>}
        <Typography variant="body2" className="letters-counter">
          {message?.length || 0}
        </Typography>
      </Box>
    </Box>
  );
};

export default ChatInputField;
