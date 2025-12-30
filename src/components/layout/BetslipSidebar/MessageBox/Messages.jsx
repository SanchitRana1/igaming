/* eslint-disable array-bracket-spacing */
import React, { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box } from '@mui/material';
import Message from './Message';
import { setIsBetslipSidebarOpen } from '../../../../redux-saga/betslip/betslip.redux';
import MessagesPin from './MessagesPin';

const Messages = ({ isChatExpandToggled }) => {
  const chatList = useSelector((state) => state.betslip.chatList);
  const isBetslipSidebarOpen = useSelector((state) => state.betslip.isBetslipSidebarOpen);
  const messagesEndRef = useRef();
  const chatListLength = useRef(0);
  const initialLoad = useRef(true);
  const dispatch = useDispatch();

  const scrollToLastMsg = useCallback((behavior) => {
    const lastMsgChildElement = messagesEndRef.current;
    lastMsgChildElement?.scrollIntoView({ behavior, block: 'end' });
  }, []);

  // useEffect(() => {
  //   const images = document.querySelectorAll('.message-wrap img');
  //   const loadListener = () => {
  //     const allLoaded = Array.from(images).every((img) => img.complete);
  //     if (allLoaded) {
  //       scrollToLastMsg('smooth');
  //     }
  //   };
  //   images.forEach((img) => {
  //     img.addEventListener('load', loadListener);
  //   });

  //   return () => {
  //     images.forEach((img) => {
  //       img.removeEventListener('load', loadListener);
  //     });
  //   };

  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [scrollToLastMsg, chatList]);

  useEffect(() => {
    if (initialLoad.current) {
      if (isBetslipSidebarOpen) {
        scrollToLastMsg('instant');
      } else {
        // setTimeout(() => {
        scrollToLastMsg('smooth');
        // }, 1500);
      }
      initialLoad.current = false;
    } else if (chatListLength.current < chatList?.length && !initialLoad.current) {
      scrollToLastMsg('smooth');
    }

    chatListLength.length = chatList?.length;
    if (!isBetslipSidebarOpen) {
      dispatch(setIsBetslipSidebarOpen(true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatList, scrollToLastMsg, initialLoad]);

  return (
    <>
      <MessagesPin isChatExpandToggled={isChatExpandToggled} />
      <Box className="message-wrap">
        {chatList?.map((chat) => (
          <Message chat={chat} key={chat.id} />
        ))}
        <span ref={messagesEndRef} />
      </Box>
    </>
  );
};

export default Messages;
