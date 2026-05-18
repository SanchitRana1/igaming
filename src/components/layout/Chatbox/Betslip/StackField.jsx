import { Box, Collapse, InputAdornment, Typography } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { setComboStake } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
// import { validateBetAmountWithDecimal } from '../../../../utils/formValidation';
// import { ComboBetAmountField } from '../style';
// import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import CurrencyName from '../../../UI-kit/CurrencyIcon';

const StackField = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  // const comboStake = useSelector((state) => state.sportsbook.betslip.comboStake);
  const stakeError = useSelector((state) => state.sportsbook.betslip.stakeError);
  const [localError, setLocalError] = useState('');
  const [inputValue, setInputValue] = useState('');

  const handleOnChange = (e) => {
    const raw = e.target.value;
    const validNumberPattern = /^(\d*\.?\d*)$/;
    if (!validNumberPattern.test(raw)) {
      setLocalError('Only numbers and decimal point are allowed');
      return;
    }
    setLocalError('');
    setInputValue(raw);
    if (raw === '') {
      dispatch(setComboStake({ stake: '' }));
      return;
    }
    // const numericValue = Number(raw);

    // if (Number.isNaN(numericValue) || numericValue <= 0) {
    //   setLocalError('Stake must be greater than 0');
    //   dispatch(setComboStake({ stake: raw }));
    //   return;
    // }

    dispatch(setComboStake({ stake: raw }));
  };

  return (
    <Box className="bet-input-box">
      <Collapse orientation="vertical" in={isCombo} mountOnEnter unmountOnExit>
        <CustomTextField
          inputType="textField"
          error={!!(stakeError || localError)}
          type="text"
          placeholder={t('betDetails.enterStake')}
          value={inputValue}
          onChange={handleOnChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Box className="icon-box">
                  {' '}
                  <CurrencyName />
                </Box>
              </InputAdornment>
            ),
          }}
        />
        <Collapse in={!!(stakeError || localError)} mountOnEnter unmountOnExit>
          <Typography className="error-msg" variant="body2" sx={{ color: 'error.main' }}>
            {localError || stakeError}&nbsp;
          </Typography>
        </Collapse>
      </Collapse>
    </Box>
  );
};

export default StackField;
