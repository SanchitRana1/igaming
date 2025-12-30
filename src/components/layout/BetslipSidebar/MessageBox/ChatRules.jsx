import React from 'react';
import { Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import i18next from 'i18next';
// import { ChatRulesWrapper } from '../style';
import { getCmsData } from '../../../../helpers/helper';
// import NoDataFound from '../../../common-ui/NoDataFound';

const ChatRules = () => {
  const { chatRules } = useSelector((state) => state.chatbox);
  return (
    <>
      <Typography variant="h1" className="dialog-title">
        Chat Rules
      </Typography>
      {chatRules ? getCmsData(chatRules[i18next?.language]) : 'no data found'}
    </>
  );
};

export default ChatRules;
