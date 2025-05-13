/* eslint-disable template-curly-spacing */
import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import Betslip from './Betslip';
import BetIcon from '../../../assets/icons/Bet';
import CloseXIcon from '../../../assets/icons/Close-X';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import BetSlipWrapper from '../BetSlip/style';

const Chatbox = ({ isChatBoxOpen, handleChatboxClose }) => {
  const theme = useTheme();

  return (
    <BetSlipWrapper theme={theme} className={`bet-slip-section ${isChatBoxOpen ? 'bet-slip-open' : ''}`}>
      <Box className="bet-slip-wrap">
        <Box className="bet-slip-header">
          <Box className="header-text-box">
            <BetIcon />
            <Typography variant="h6" className="header-text">
              Betslip
            </Typography>
          </Box>

          <Box className="close-btn-box">
            <CustomButtonIcon onClick={handleChatboxClose}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Betslip />
      </Box>
    </BetSlipWrapper>
  );
};

export default Chatbox;
