/* eslint-disable no-unused-vars */
import { Box, TextField, Typography, InputAdornment } from '@mui/material';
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
import { useTranslation } from 'react-i18next';
import { setApplyBet, setQuickBet, setQuickBetAmount } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { compareInString, preventSymbolsInNumField, validateAmount } from '../../../../helpers/helper';
import { QuickBetWrapper } from './style';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
// import { CheckMarkIcon } from '@assets/icons';

const QUICK_BET_AMOUNTS = [10, 25, 100, 1000];

const QuickBet = () => {
  const dispatch = useDispatch();
  const [amountError, setAmountError] = useState('');
  const quickBetAmount = useSelector((state) => state.sportsbook.betslip.quickBetAmount);
  const applyBet = useSelector((state) => state.sportsbook.betslip.applyBet);
  const applyBetAmount = useSelector((state) => state.sportsbook.betslip.applyBetAmount);
  const limits = useSelector((state) => state.sportsbook.betslip.limits);
  const { t } = useTranslation();
  // const handleAmountBtn = ({ amount = null, applyBetStatus = false }) => {
  //   let error = false;
  //   if (amount !== null) {
  //     if (limits?.maxBet < Number(amount)) {
  //       setAmountError(`Maximum Bet ${limits.maxBet}`);
  //       error = true;
  //     }
  //     if (!Number(amount) || limits?.minBet > Number(amount)) {
  //       setAmountError(`Minimum Bet ${limits.minBet}`);
  //       error = true;
  //     }
  //     if (!error) {
  //       setAmountError('');
  //     }
  //     dispatch(setQuickBetAmount({ amount: `${amount}` }));
  //   }
  //   if (applyBetStatus && !amountError) {
  //     dispatch(setApplyBet(Number(quickBetAmount)));
  //   }
  // };

  // const handleAmountBtn = ({ amount, applyBetStatus = false }) => {
  //   if (!amount || amount !== undefined || amount !== null) {
  //     const errorMsg = validateAmount({amount, limits, t});
  //     setAmountError(errorMsg);
  //     dispatch(setQuickBetAmount({ amount: String(amount) }));
  //   }
  //   if (applyBetStatus && !amountError) {
  //     dispatch(setApplyBet(Number(quickBetAmount)));
  //   }
  // };
  const handleAmountBtn = ({ amount, applyBetStatus = false }) => {
    if (applyBetStatus) {
      const errorMsg = validateAmount({
        amount: quickBetAmount,
        limits,
        t,
      });
      setAmountError(errorMsg);
      if (!errorMsg) {
        dispatch(setApplyBet(Number(quickBetAmount)));
      }
      return;
    }
    const errorMsg = validateAmount({
      amount,
      limits,
      t,
    });
    setAmountError(errorMsg);
    dispatch(setQuickBetAmount({ amount: String(amount) }));
  };

  // useEffect(() => {
  //   if (limits?.maxBet < Number(quickBetAmount)) {
  //     setAmountError(`Maximum Bet ${limits.maxBet}`);
  //   }
  //   if (!Number(quickBetAmount) || limits?.minBet > Number(quickBetAmount)) {
  //     setAmountError(`Minimum Bet ${limits.minBet}`);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [limits.maxBet, limits.minBet]);

  useEffect(() => {
    if (!quickBetAmount) return;
    setAmountError(validateAmount({ amount: quickBetAmount, limits, t }));
  }, [quickBetAmount, limits?.minBet, limits?.maxBet]);

  const handleQuickBetTurnOff = () => {
    dispatch(setQuickBet(false));
  };

  const amountTextFieldObj = {};
  const isApplyBet = applyBet && !compareInString(applyBetAmount, quickBetAmount);
  if (!isApplyBet) {
    amountTextFieldObj.InputProps = {
      endAdornment: (
        <InputAdornment className="icon-box" position="end">
          <CircleCheckIcon />
        </InputAdornment>
      ),
    };
  }

  return (
    <QuickBetWrapper className="quick-bet-wrapper">
      <Typography className="quick-bet-msg">
        {t('quickBetInfo')}
        <Link to="/sportsbook/mybets">{t('myBets')}</Link> !
      </Typography>
      <Box className="quick-bet-amount">
        {/* <Box className="quick-amount-btn-wrapper">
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
        </Box> */}
        <Box className="quick-amount-btn-wrapper">
          {QUICK_BET_AMOUNTS?.map((amount) => (
            <CustomButton
              key={amount}
              onClick={() => handleAmountBtn({ amount })}
              className={`quick-amount-btn ${quickBetAmount === String(amount) ? 'active' : ''}`}
            >
              {amount}
            </CustomButton>
          ))}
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
            // InputProps={{ endAdornment: <CircleCheckIcon /> }}
          />
          {isApplyBet ? (
            <CustomButton
              buttonType="primary"
              disabled={!quickBetAmount || amountError}
              onClick={() => handleAmountBtn({ applyBetStatus: true })}
              className="quick-amount-btn"
            >
              {t('applyBet')}
            </CustomButton>
          ) : null}
        </Box>
        <Typography className="apply-bet-msg">
          {t('quickBetActiveWithAmount', { amount: Number(applyBetAmount).toFixed(2) })}
        </Typography>
        <CustomButton buttonType="secondary" onClick={handleQuickBetTurnOff} className="quick-bet-off-btn">
          {t('turnOffQuickBet')}
        </CustomButton>
      </Box>
    </QuickBetWrapper>
  );
};

export default QuickBet;
