import React, { useState } from 'react';
import { Box, Divider, Typography, useTheme } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../assets/icons/Close-X';
import BetSlipWrapper from './style';
import BetIcon from '../../../assets/icons/Bet';
import BetSlipCard from './components/BetSlipCard/BetSlipCard';
import CustomButtonTabs from '../../Common_UI/CustomButtonTabs/CustomButtonTabs';

const BetSlip = ({ isBetSlipSidebarOpen, setIsBetSlipSidebarOpen }) => {
  const theme = useTheme();

  const [buttonTabIndex, setButtonTabIndex] = useState(0);

  const tabs = [{ label: 'Single' }, { label: 'Multi' }];

  const handleTabChange = (event, newValue) => {
    setButtonTabIndex(newValue);
  };

  const handleClickBetSlipSidebarOpen = () => {
    setIsBetSlipSidebarOpen(!isBetSlipSidebarOpen);
  };

  return (
    <BetSlipWrapper theme={theme} className={`bet-slip-section ${isBetSlipSidebarOpen ? 'bet-slip-open' : ''}`}>
      <Box className="bet-slip-wrap">
        <Box className="bet-slip-header">
          <Box className="header-text-box">
            <BetIcon />
            <Typography variant="h6" className="header-text">
              Betslip
            </Typography>
          </Box>

          <Box className="close-btn-box">
            <CustomButtonIcon onClick={handleClickBetSlipSidebarOpen}>
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        </Box>

        <Box className="bet-slip-sub-header">
          <Box className="btn-tabs-box">
            <CustomButtonTabs tabs={tabs} defaultValue={buttonTabIndex} onChange={handleTabChange} useButtonTabs />
          </Box>

          <Divider />

          <Box className="clear-btn-box">
            <CustomButton buttonType="textButton">Clear All</CustomButton>
          </Box>
        </Box>

        <Box className="bet-slip-body">
          <Box className="bet-slip-body-inner">
            <BetSlipCard />
          </Box>
        </Box>

        <Box className="bet-slip-footer">
          <Box className="bet-place-list-text-wrap">
            <Box className="text-box">
              <Typography component="span" className="text-left">
                Total Stake
              </Typography>
              <Typography component="span" className="text-right">
                0.00000 <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography component="span" className="text-left">
                Est. Payout
              </Typography>
              <Typography component="span" className="text-right">
                0.00000 <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />
              </Typography>
            </Box>
          </Box>

          <CustomButton buttonType="primary" fullWidth>
            Place Bet
          </CustomButton>
        </Box>
      </Box>
    </BetSlipWrapper>
  );
};

export default BetSlip;
