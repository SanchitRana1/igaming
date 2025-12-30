/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import React, { forwardRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography, DialogContent, Dialog, IconButton, Slide } from '@mui/material';
import useHelper from './hooks/useHelper';
// import { CloseXIcon } from '../../../../assets/icons';

const Transition = forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);

const Message = ({ chat }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [currDialogImg, setCurrDialogImg] = useState('');
  const userData = useSelector((state) => state.user.userData);
  // const isMessageSendingInProgress = useSelector(
  //   (state) => state.chatbox.isMessageSendingInProgress
  // );
  const isOwner = Number(chat?.ownerId) === Number(userData?.id);
  const username =
    chat?.ownerType?.toLowerCase()?.includes('admin') || chat?.adminUser ? 'moderator' : chat?.user?.username || 'User';

  const userTierImageUrl = chat?.ownerType?.toLowerCase()?.includes('admin')
    ? '/assets/images/stock-images/ModeratorBadge.svg'
    : chat?.user?.tierCategory?.tierImage || chat?.tierImage;
  const userMsg = chat?.message;
  const { getHighlightedMention, replaceMentionWithValue } = useHelper();

  // Function to handle dialog open
  const handleDialogOpen = (imgPath) => {
    setCurrDialogImg(imgPath);
    setOpenDialog(true);
  };

  // Function to handle dialog close
  const handleDialogClose = () => {
    setCurrDialogImg('');
    setOpenDialog(false);
  };

  const modifyMessage = (message) => {
    const msg = replaceMentionWithValue(message || '');
    return getHighlightedMention(msg);
  };

  // Function to download doc files
  const downloadFile = async (documentUrl) => {
    const response = await fetch(documentUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const nameArr = documentUrl?.split('/');
    a.download = nameArr?.length > 0 ? nameArr[nameArr.length - 1] : 'chat-doc';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Function to render the content based on response
  const renderContent = (documentUrl) => {
    if (documentUrl) {
      if (/\.(jpeg|jpg|gif|png|svg|webp|tiff|bmp|heif|heic|raw|psd|dng)$/.test(documentUrl)) {
        return (
          // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
          <img
            src={documentUrl}
            alt={documentUrl}
            className="file-image"
            onError={(event) => {
              const newSrc = '/assets/images/stock-images/sample-document.svg';
              event.target.setAttribute('src', newSrc);
            }}
            onClick={() => handleDialogOpen(documentUrl)}
          />
        );
      }
      if (/\.(mov|mp4|ogg|oga|webm|mp2)$/.test(documentUrl)) {
        return (
          <iframe title="Video Player" width="200px" height="auto" src={documentUrl} frameBorder="0" allowFullScreen />
        );
      }
      return (
        <img
          src="/assets/images/stock-images/sample-document.svg"
          alt="document"
          className="default-file-image"
          onClick={() => downloadFile(documentUrl)}
        />
      );
    }
    return null;
  };

  return (
    <Box className="message-container" style={{ marginLeft: isOwner ? 'auto' : '' }}>
      <Box className="message-box">
        <Box style={{ display: isOwner ? 'none' : 'flex', marginBottom: '0.25rem' }}>
          {!isOwner && (
            <img
              style={{
                width: '1.25rem',
                height: '1.25rem',
                objectFit: 'contain',
                objectPosition: 'center',
                display: 'inline-block',
                marginRight: '0.5rem',
              }}
              src={userTierImageUrl}
              alt=""
            />
          )}
          <Typography variant="h6" className="user-name" style={{ color: isOwner ? '#FFBB4C' : '' }}>
            {isOwner ? '' : `${username} ` || 'XXXX '}
          </Typography>
          {/* <Checkbox icon={<PinIcon />} checkedIcon={<UnpinIcon />} /> */}
        </Box>
        {userMsg || userMsg === 0 ? (
          <Typography
            variant="body1"
            className="message-text"
            style={{
              color: isOwner ? '#FFBB4C' : '',
            }}
          >
            {modifyMessage(userMsg)}{' '}
            {chat?.status === 'Failed' ? (
              <Typography style={{ clear: 'both', color: 'red', fontSize: '0.625rem' }}>{chat?.status}</Typography>
            ) : (
              ''
            )}
          </Typography>
        ) : null}
      </Box>

      {chat?.status && chat?.preview ? (
        <>
          <Box
            className="message-img-box"
            style={{
              marginLeft: isOwner ? 'auto' : '',
              justifyContent: isOwner ? 'end' : 'normal',
            }}
          >
            <img
              src={chat?.preview}
              alt="document"
              onError={(event) => {
                if (!event?.target?.src.includes('sample-document')) {
                  const newSrc = '/assets/images/stock-images/file-icon.svg';
                  event.target.setAttribute('src', newSrc);
                }
              }}
              className="default-file-image"
              style={{ marginRight: '5px' }}
            />
          </Box>
          {chat?.status === 'Failed' ? (
            <Typography
              style={{
                clear: 'both',
                color: '#ff0000',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                marginLeft: 'auto',
                marginBottom: '0',
              }}
            >
              {chat?.status}
            </Typography>
          ) : (
            ''
          )}
        </>
      ) : chat.filePath ? (
        <>
          <Box
            className="message-img-box"
            style={{
              marginLeft: isOwner ? 'auto' : '',
              justifyContent: isOwner ? 'end' : 'normal',
            }}
          >
            {renderContent(chat?.filePath)}
          </Box>
          {/* <p
            style={{
              clear: 'both',
              color: '#ff0000',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              marginLeft: 'auto',
              marginBottom: '0',
            }}
          >
            Failed
          </p> */}
          <Dialog
            className="img-preview-dialog"
            fullScreen
            open={openDialog}
            onClose={handleDialogClose}
            TransitionComponent={Transition}
          >
            {handleDialogClose ? (
              <IconButton className="dialog-close-btn" aria-label="close" onClick={handleDialogClose}>
                Closeicon{' '}
              </IconButton>
            ) : null}
            <DialogContent>
              {currDialogImg && (
                <Box className="message-img-box">
                  <img src={currDialogImg} alt="Document" />
                </Box>
              )}
            </DialogContent>
          </Dialog>
        </>
      ) : (
        ''
      )}

      {/* {chat?.filePath ? (
        <>
          <Box
            className="message-img-box"
            style={{
              marginLeft: isOwner ? 'auto' : '',
              justifyContent: isOwner ? 'end' : 'normal',
            }}
          >
            {chat?.status === 'Failed' && chat?.preview ? (
              <>
                <img
                  src={chat?.preview}
                  alt="document"
                  onError={(event) => {
                    if (!event?.target?.src.includes('sample-document')) {
                      const newSrc = '/assets/images/stock-images/file-icon.svg';
                      event.target.setAttribute('src', newSrc);
                    }
                  }}
                  className="default-file-image"
                  style={{ marginRight: '5px' }}
                />
                {chat?.status ? (
                  <Typography style={{ clear: 'both', color: 'red', fontSize: '10px' }}>{chat?.status}</Typography>
                ) : (
                  ''
                )}
              </>
            ) : (
              renderContent(chat?.filePath)
            )}
          </Box>
        </>
      ) : (
        ''
      )} */}
    </Box>
  );
};

export default Message;
