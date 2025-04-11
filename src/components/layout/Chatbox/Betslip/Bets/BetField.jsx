import React from 'react';
import { useSelector } from 'react-redux';
import { InputAdornment, TextField } from '@mui/material';
// import CustomTextField  from '@components/Common_UI/CustomTextField';
import CurrencyIcon from '../../../../UI-kit/CurrencyIcon';

const BetField = ({ addStake, index, bet }) => {
  const displayInFiat = useSelector((state) => state.user.displayInFiat);

  return (
    <TextField
      type="text"
      fullWidth
      placeholder="0"
      value={bet?.stake}
      onChange={(e) => addStake(e, index, bet, displayInFiat)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <CurrencyIcon />
          </InputAdornment>
        ),
      }}
    />
  );
};

export default BetField;
