import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, InputAdornment, Typography } from '@mui/material';
import Decimal from 'decimal.js-light';
import { useTranslation } from 'react-i18next';
// import CustomTextField  from '@components/Common_UI/CustomTextField';
// import CurrencyIcon from '../../../../UI-kit/CurrencyIcon';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CurrencyName from '../../../../UI-kit/CurrencyIcon';
import { normalizeStake } from '../../../../../helpers/helper';

const BetField = ({ addStake, index, bet, isRecent = false }) => {
  const displayInFiat = useSelector((state) => state.user.displayInFiat);
  // const [inputValue, setInputValue] = useState(bet?.stake ?? '');
  const [inputValue, setInputValue] = useState(normalizeStake(bet?.stake));
  const [inputError, setInputError] = useState('');
  const { activeWallet } = useSelector((state) => state.user);
  const { t } = useTranslation();
  const reuseClicked = useSelector((state) => state.sportsbook.betslip.reuseClicked);

  const freeBetRestrictionMessage = useMemo(
    () =>
      // if (activeWallet?.Currency?.code === 'FREE_BET' && activeWallet?.isActive === false) {
      //   return t('freeBetActivationRequired');
      // }
      '',
    [activeWallet, t]
  );

  useEffect(() => {
    // setInputValue(bet?.stake ?? '');
    setInputValue(normalizeStake(bet?.stake));
  }, [bet?.stake]);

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
            {t('totalStake')}
          </Typography>

          <Box className="stake-value-box" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Typography component="span" className="stake-text" sx={{ fontWeight: 400 }}>
              {bet?.stake ?? '0'}
            </Typography>
            <Box className="icon-box" sx={{ display: 'inline-flex', alignItems: 'center' }}>
              <CurrencyName currencyCode={reuseClicked ? null : bet?.currencyCode} />
            </Box>
          </Box>
        </Box>
      ) : (
        <CustomTextField
          inputType="textField"
          placeholder={t('betDetails.enterStake')}
          value={inputValue}
          error={!!(inputError || freeBetRestrictionMessage)}
          helperText={inputError || freeBetRestrictionMessage || ''}
          disabled={!!freeBetRestrictionMessage}
          onChange={(e) => {
            if (freeBetRestrictionMessage) {
              return;
            }
            const raw = e.target.value;
            const validNumberPattern = /^(\d*\.?\d*)$/;

            if (!validNumberPattern.test(raw)) {
              setInputError('Enter Amount Greater Than 0');
              return;
            }
            // setInputError('');
            // setInputValue(raw);

            // if (raw === '') {
            //   addStake({ target: { value: '' } }, index, bet, displayInFiat);
            //   return;
            // }

            // const numericValue = Number(raw);

            // if (Number.isNaN(numericValue) || numericValue <= 0) {
            //   setInputError('Stake must be greater than 0');
            //   return;
            // }
            addStake({ target: { value: raw } }, index, bet, displayInFiat);
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Box className="icon-box">
                  <CurrencyName currencyCode={reuseClicked ? null : bet?.currencyCode} />

                  {/* {currencyIcon || <img src="/assets/images/stock-images/currency-icon.webp" alt="Currency" />} */}
                </Box>
              </InputAdornment>
            ),
          }}
        />
      )}

      <Box className="estimated-payout-box" sx={{ mt: 1 }}>
        <Typography component="span" className="sub-label-text">
          {t('betDetails.estPayout')}
        </Typography>
        <Typography component="span" className="estimated-payout-text">
          {new Decimal(Number(bet?.odds)).times(Number(bet.stake)).toString() || 0.0}{' '}
          <CurrencyName sx={{ height: 'unset', padding: '0' }} currencyCode={reuseClicked ? null : bet?.currencyCode} />
        </Typography>
      </Box>
    </Box>
  );
};

export default BetField;
