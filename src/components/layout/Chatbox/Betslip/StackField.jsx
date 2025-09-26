import { Box, Collapse, InputAdornment, Typography } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setComboStake } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { validateBetAmountWithDecimal } from '../../../../utils/formValidation';
// import { ComboBetAmountField } from '../style';
// import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import CurrencyName from '../../../UI-kit/CurrencyIcon';

const StackField = () => {
  const dispatch = useDispatch();
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  // const comboStake = useSelector((state) => state.sportsbook.betslip.comboStake);
  const stakeError = useSelector((state) => state.sportsbook.betslip.stakeError);

  const handleOnChange = (e) => {
    const value = e.target.value;
    if (validateBetAmountWithDecimal(value) || value === '') {
      dispatch(setComboStake({ stake: value }));
    }
  };

  return (
    <Box className="bet-input-box">
      <Collapse orientation="vertical" in={isCombo} mountOnEnter unmountOnExit>
        <CustomTextField
          inputType="textField"
          error={!!stakeError}
          type="text"
          placeholder="Enter Stake"
          // value={comboStake}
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
        <Collapse in={!!stakeError} mountOnEnter unmountOnExit>
          <Typography className="error-msg" variant="body2">
            {stakeError}&nbsp;
          </Typography>
        </Collapse>
      </Collapse>
    </Box>
  );
};

export default StackField;
