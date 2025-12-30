import React, { useState } from 'react';
import { Box, Chip, ListItemText, Menu, MenuItem, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { useSelector } from 'react-redux';

const MessagesPin = ({ isChatExpandToggled }) => {
  const MessagesPinOPTIONS = { dragFree: true, align: 'start', skipSnaps: true, duration: 40 };
  const pinnedMsgs = useSelector((state) => state.chatbox.pinnedMsgs);
  const [emblaRef] = useEmblaCarousel(MessagesPinOPTIONS);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [msg, setMsg] = useState();
  const open = Boolean(anchorEl);

  const handleClick = (event, item) => {
    setMsg(item.message);
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setMsg('');
    setAnchorEl(null);
  };

  return (
    <>
      <Box className="messages-pin-wrap">
        <Box className="messages-pin-box">
          <Box className="embla">
            <Box className="embla__viewport" ref={emblaRef}>
              <Box className="embla__container">
                {pinnedMsgs.length
                  ? pinnedMsgs.map((item) => (
                      <Box key={item.id} className="embla__slide">
                        <Chip
                          avatar={<img src="/assets/images/stock-images/ModeratorBadge.svg" alt="" />}
                          label={item.message}
                          variant="outlined"
                          onClick={(e) => handleClick(e, item)}
                          // onDelete={handleDelete}
                          aria-expanded={open ? 'true' : undefined}
                        />
                      </Box>
                    ))
                  : null}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        // className="message-pin-menu-dropdown"
        className={`message-pin-menu-dropdown ${isChatExpandToggled ? 'message-pin-menu-dropdown-expand' : ''}`}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem className="list-text-item">
          <Box className="user-img-name-box">
            <img src="/assets/images/stock-images/ModeratorBadge.svg" alt="" />
            <Typography variant="h6" className="user-name">
              Admin
            </Typography>
          </Box>
          <ListItemText>{msg}</ListItemText>
        </MenuItem>
        <MenuItem className="close-btn" onClick={handleClose}>
          Close
        </MenuItem>
      </Menu>
    </>
  );
};

export default MessagesPin;
