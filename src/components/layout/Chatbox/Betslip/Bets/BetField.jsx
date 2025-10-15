import React from 'react';
import { useSelector } from 'react-redux';
import { Box, InputAdornment, Typography } from '@mui/material';
import Decimal from 'decimal.js-light';
// import CustomTextField  from '@components/Common_UI/CustomTextField';
// import CurrencyIcon from '../../../../UI-kit/CurrencyIcon';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CurrencyName from '../../../../UI-kit/CurrencyIcon';

const BetField = ({ addStake, index, bet, isRecent = false }) => {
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
      {isRecent ? (
        <Box
          className="stake-display-box"
          sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0.5, whiteSpace: 'nowrap' }}
        >
          <Typography component="span" className="sub-label-text" sx={{ fontWeight: 300, mt: 0.5 }}>
            Total Stake
          </Typography>

          <Box className="stake-value-box" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Typography component="span" className="stake-text" sx={{ fontWeight: 400 }}>
              {bet?.stake ?? '0'}
            </Typography>
            <Box className="icon-box" sx={{ display: 'inline-flex', alignItems: 'center' }}>
              <CurrencyName />
            </Box>
          </Box>
        </Box>
      ) : (
        <CustomTextField
          inputType="textField"
          placeholder="Enter Stake"
          // value={bet?.stake}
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
      )}

      <Box className="estimated-payout-box" sx={{ mt: 1 }}>
        <Typography component="span" className="sub-label-text">
          Est. Payout
        </Typography>
        <Typography component="span" className="estimated-payout-text">
          {new Decimal(Number(bet?.odds)).times(Number(bet.stake)).toString() || 0.0}{' '}
          <CurrencyName sx={{ height: 'unset', padding: '0' }} />
        </Typography>
      </Box>
    </Box>
  );
};

export default BetField;
