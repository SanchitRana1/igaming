/* eslint-disable no-unused-vars */
import { Box, TextField, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
// import {
//   CustomMainDarkButton,
//   CustomSecondaryButton,
//   CustomSkewMainButton,
// } from '../../../common-ui/CustomButtons/CustomButton';
// import { CustomTextField } from '../../../common-ui/CustomFormInputs/CustomFormInputs';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { setApplyBet, setQuickBet, setQuickBetAmount } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { compareInString, preventSymbolsInNumField } from '../../../../helpers/helper';
// import { CheckMarkIcon } from '../../../../assets/icons';

const QuickBet = () => {
  const dispatch = useDispatch();
  const [amountError, setAmountError] = useState('');
  const quickBetAmount = useSelector((state) => state.sportsbook.betslip.quickBetAmount);
  const applyBet = useSelector((state) => state.sportsbook.betslip.applyBet);
  const applyBetAmount = useSelector((state) => state.sportsbook.betslip.applyBetAmount);
  const limits = useSelector((state) => state.sportsbook.betslip.limits);

  const handleAmountBtn = ({ amount = null, applyBetStatus = false }) => {
    let error = false;
    if (amount !== null) {
      if (limits?.maxBet < Number(amount)) {
        setAmountError(`Maximum Bet ${limits.maxBet}`);
        error = true;
      }
      if (!Number(amount) || limits?.minBet > Number(amount)) {
        setAmountError(`Minimum Bet ${limits.minBet}`);
        error = true;
      }
      if (!error) {
        setAmountError('');
      }
      dispatch(setQuickBetAmount({ amount: `${amount}` }));
    }
    if (applyBetStatus && !amountError) {
      dispatch(setApplyBet(Number(quickBetAmount)));
    }
  };

  useEffect(() => {
    if (limits?.maxBet < Number(quickBetAmount)) {
      setAmountError(`Maximum Bet ${limits.maxBet}`);
    }
    if (!Number(quickBetAmount) || limits?.minBet > Number(quickBetAmount)) {
      setAmountError(`Minimum Bet ${limits.minBet}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limits.maxBet, limits.minBet]);

  const handleQuickBetTurnOff = () => {
    dispatch(setQuickBet(false));
  };

  const amountTextFieldObj = {};
  const isApplyBet = applyBet && !compareInString(applyBetAmount, quickBetAmount);
  if (!isApplyBet) {
    amountTextFieldObj.InputProps = { endAdornment: 'CheckMarkIcon' };
  }

  return (
    <Box className="quick-bet-wrapper">
      <Typography className="quick-bet-msg">
        QuickBet mode is on! After single click on any selection, it will place your bet immediately. See all your bets
        on <Link to="/sportsbook/mybets">My bets</Link>
      </Typography>
      <Box className="quick-bet-amount">
        <Box className="quick-amount-btn-wrapper">
          <CustomButton
            onClick={() => handleAmountBtn({ amount: 10 })}
            className={`quick-amount-btn ${quickBetAmount === '10' ? 'active' : ''}`}
          >
            10
          </CustomButton>
          <CustomButton
            onClick={() => handleAmountBtn({ amount: 100 })}
            className={`quick-amount-btn ${quickBetAmount === '100' ? 'active' : ''}`}
          >
            100
          </CustomButton>
          <CustomButton
            onClick={() => handleAmountBtn({ amount: 1000 })}
            className={`quick-amount-btn ${quickBetAmount === '1000' ? 'active' : ''}`}
          >
            1000
          </CustomButton>
          <CustomButton
            onClick={() => handleAmountBtn({ amount: 10000 })}
            className={`quick-amount-btn ${quickBetAmount === '10000' ? 'active' : ''}`}
          >
            10000
          </CustomButton>
        </Box>
        <Box className="applybet-textfield-wrapper">
          <TextField
            error={!!amountError}
            helperText={amountError}
            placeholder="0"
            value={quickBetAmount}
            onChange={(e) => handleAmountBtn({ amount: e.target.value })}
            type="number"
            onKeyDown={preventSymbolsInNumField}
            // eslint-disable-next-line react/jsx-props-no-spreading
            {...amountTextFieldObj}
            // InputProps={{ endAdornment: <CheckMarkIcon /> }}
          />
          {isApplyBet ? (
            <CustomButton
              disabled={!quickBetAmount || amountError}
              onClick={() => handleAmountBtn({ applyBetStatus: true })}
              className="quick-amount-btn"
            >
              Apply Bet
            </CustomButton>
          ) : null}
        </Box>
        <Typography className="apply-bet-msg">
          Quick Bet is active with {Number(applyBetAmount).toFixed(9)} bet
        </Typography>
        <CustomButton onClick={handleQuickBetTurnOff} className="quick-bet-off-btn">
          Turn off quick bet
        </CustomButton>
      </Box>
    </Box>
  );
};

export default QuickBet;
