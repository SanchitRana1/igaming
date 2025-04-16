import React from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import BetSlipCardWrapper from './style';
import CustomButtonIcon from '../../../../Common_UI/CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../../../assets/icons/Close-X';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';

const BetSlipCard = ({ teamsNameText, winnerTeamName, winnerTeamOdd, currencyIcon }) => {
  console.log();

  return (
    <BetSlipCardWrapper className="bet-slip-card">
      <Box className="card-header">
        <Typography variant="h5" className="heading-text">
          {teamsNameText || 'Teams name text'}
        </Typography>
        <CustomButtonIcon className="close-btn">
          <CloseXIcon />
        </CustomButtonIcon>
      </Box>

      <Box className="card-body">
        <Typography component="span" className="label-text">
          Winner
        </Typography>

        <Box className="winner-team-box">
          <Typography variant="h6" className="winner-team-name">
            {winnerTeamName || 'Winner team name'}
          </Typography>
          <Typography component="span" className="winner-team-odd-text">
            {winnerTeamOdd || '0.00'}
          </Typography>
        </Box>

        <Box className="bet-input-box">
          <CustomTextField
            inputType="textField"
            placeholder="0.00000"
            value="0.00000"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Box className="icon-box">
                    {currencyIcon || <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />}
                  </Box>
                </InputAdornment>
              ),
            }}
          />

          <Box className="estimated-payout-box">
            <Typography component="span" className="sub-label-text">
              Est. Payout
            </Typography>
            <Typography component="span" className="estimated-payout-text">
              0.00000 <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />
            </Typography>
          </Box>
        </Box>
      </Box>
    </BetSlipCardWrapper>
  );
};

export default BetSlipCard;
