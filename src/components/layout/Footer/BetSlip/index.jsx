import React from 'react'
import { Box, useTheme } from '@mui/material';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../../assets/icons/Close-X';
import BetSlipWrapper from './style'

const BetSlip = ({ isBetSlipOpen, setIsBetSlipOpen }) => {
  const theme = useTheme();

  const handleClickBetSlipOpen = () => {
    setIsBetSlipOpen(!isBetSlipOpen);
  };

  return (
    <BetSlipWrapper theme={theme} className={`bet-slip-section ${isBetSlipOpen ? 'bet-slip-open' : ''}`}>
      <Box className="bet-slip-wrap">
        <Box className="bet-slip-header">
        bet-slip-header
          <Box className="menu-btn-box">
            <CustomButtonIcon onClick={handleClickBetSlipOpen}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Box className="bet-slip-body">
          <Box className="bet-slip-body-inner">
          bet-slip-body
          </Box>
        </Box>
      </Box>
    </BetSlipWrapper>
  )
}

export default BetSlip