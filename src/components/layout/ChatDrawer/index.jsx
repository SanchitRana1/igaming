/* eslint-disable jsx-a11y/iframe-has-title */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@mui/material';
import './chatDrawer.scss';
import { setShowChat } from 'redux-thunk/redux/slices/settings.slice';
import config from 'config/app.config';
import { CHAT_ACTIONS } from 'SportsBook/BetBalancer/Helper/constants';
import { setUserLoginPopup } from '../../../redux-saga/redux/authentication/index';

// Chat module: iframe
const ChatDrawer = () => {
  const dispatch = useDispatch();
  const { showChat } = useSelector((state) => state?.settings);

  useEffect(() => {
    window.addEventListener('message', (event) => {
      if (event.origin === config.REACT_APP_CHAT_URL) {
        const data = JSON.parse(event?.data);
        if (data?.action === CHAT_ACTIONS.CLOSE_CHAT) {
          dispatch(setShowChat(false));
        }
        if (data?.action === CHAT_ACTIONS.LOGIN_PROMPT) {
          dispatch(setUserLoginPopup(true));
        }
      }
    });

    return () => {
      // eslint-disable-next-line no-unused-vars
      window.removeEventListener('message', (event) => {
        // eslint-disable-next-line no-console
        console.log('Chat listener removed');
      });
    };
  }, []);

  return (
    <Grid className={`chat-wrap ${!showChat ? 'chat-close' : ''}`}>
      <iframe src={config.REACT_APP_CHAT_URL} id="chat-drawer" />
    </Grid>
  );
};

export default ChatDrawer;
