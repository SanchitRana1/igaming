import React from 'react';
import { useSelector } from 'react-redux';
import { Box, InputAdornment, Typography } from '@mui/material';
// import CustomTextField  from '@components/Common_UI/CustomTextField';
// import CurrencyIcon from '../../../../UI-kit/CurrencyIcon';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CurrencyName from '../../../../UI-kit/CurrencyIcon';

const BetField = ({ addStake, index, bet }) => {
  const displayInFiat = useSelector((state) => state.user.displayInFiat);

  return (
    // <TextField
    //   type="text"
    //   fullWidth
    //   placeholder="0"
    //   value={bet?.stake}
    //   onChange={(e) => addStake(e, index, bet, displayInFiat)}
    //   InputProps={{
    //     startAdornment: (
    //       <InputAdornment position="start">
    //         <CurrencyIcon />
    //       </InputAdornment>
    //     ),
    //   }}
    // />
    <Box className="bet-input-box">
      <CustomTextField
        inputType="textField"
        placeholder="0"
        value={bet?.stake}
        onChange={(e) => addStake(e, index, bet, displayInFiat)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Box className="icon-box">
                <CurrencyName />

                {/* {currencyIcon || <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />} */}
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
  );
};

export default BetField;
