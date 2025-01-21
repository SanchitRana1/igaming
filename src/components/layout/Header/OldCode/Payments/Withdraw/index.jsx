import React from 'react';
import { Box, InputAdornment, MenuItem, Typography } from '@mui/material';
import Decimal from 'decimal.js-light';
import useWithdraw from './useWithdraw';
import { CustomMainButton, CustomMainDarkButton } from '../../../../../common-ui/CustomButtons/CustomButton';
import { CustomSelect, CustomTextField } from '../../../../../common-ui/CustomFormInputs/CustomFormInputs';
import { BitcoinIcon } from '../../../../../../assets/icons';
import { CurrencyWrapper } from '../../style';
import { formatCurrency } from '../../../../../../helpers/helper';
import { SubmitLoaderWrapper } from '../style';

const Withdraw = () => {
  const {
    t,
    userWallets,
    walletId,
    handleCurrencyChange,
    address,
    handleAddressChange,
    amount,
    handleAmountChange,
    errorMsg,
    submit,
    generateWithdrawalReqloading,
    selectedCurrency,
    handleMaxClick,
    withdrawalFees,
  } = useWithdraw();

  const safeDivide = (numerator, denominator, fallback = '0') => {
    const num = Number(numerator);
    const denom = Number(denominator);
    if (Number.isNaN(num) || Number.isNaN(denom) || denom === 0) {
      return fallback;
    }
    return new Decimal(num).dividedBy(denom).toFixed(2); // Assuming you want to format the result to 2 decimal places
  };

  return (
    <>
      <Typography variant="body1" className="select-label">
        {t('HEADER.CURRENCY')}
      </Typography>
      <CustomSelect
        fullWidth
        value={walletId}
        className="currency-select"
        label={errorMsg?.walletId || t('HEADER.CURRENCY')}
        onChange={(e) => handleCurrencyChange(e.target.value)}
        error={!!errorMsg?.walletId}
        displayEmpty
        inputLabel={walletId !== 'select' ? errorMsg?.walletId : ''}
        // inputLabel="Currency"
        // IconComponent={CaretDownIcon}
        name="walletId"
      >
        <MenuItem disabled value="select">
          <CurrencyWrapper>
            <Typography className="currency-detail">
              <BitcoinIcon />
              {t('HEADER.SELECT_CURRENCY')}
            </Typography>
            <Typography className="currency-amount">-</Typography>
          </CurrencyWrapper>
        </MenuItem>
        {userWallets?.map((item) => (
          <MenuItem key={item?.id} value={item?.id}>
            <CurrencyWrapper>
              <Typography className="currency-detail">
                {item?.currency?.currencyImageUrl ? (
                  <img src={item?.currency?.currencyImageUrl} style={{ marginRight: '10px' }} alt="currency-icon" />
                ) : (
                  <BitcoinIcon />
                )}
                {item?.currency?.code}
              </Typography>
              <Typography className="currency-amount">{formatCurrency(item?.amount)}</Typography>
            </CurrencyWrapper>
          </MenuItem>
        ))}
      </CustomSelect>

      <Box className="address-wrapper">
        <Typography className="select-label">{t('TRANSACTION.BITCOIN_DEPOSIT_ADDRESS')}</Typography>
        <CustomTextField
          fullWidth
          // placeholder={!errorMsg?.address ? t('TRANSACTION.ENTER_BITCOIN_ADDRESS') : ''}
          error={!!errorMsg?.address}
          label={errorMsg?.address}
          value={address}
          onChange={(e) => handleAddressChange(e.target.value)}
        />

        <Box className="fund-amount-wrapper">
          <Typography variant="span" className="select-label">
            {t('TRANSACTION.AMOUNT')}
          </Typography>
          <Typography variant="span" className="converted-amount">
            {safeDivide(amount, selectedCurrency?.currency?.exchangeRate, '0')} USD
          </Typography>
          <CustomTextField
            fullWidth
            // placeholder={!errorMsg?.amount ? 'Enter Amount' : ''}
            error={!!errorMsg?.amount}
            label={errorMsg?.amount}
            // label={errorMsg?.amount}
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <CustomMainDarkButton position="end" onClick={handleMaxClick}>
                    Max
                  </CustomMainDarkButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>
        <CustomMainButton className="withdraw-btn" disabled={generateWithdrawalReqloading} onClick={submit}>
          {' '}
          {!generateWithdrawalReqloading ? t('COMMON.CONFIRM') : <SubmitLoaderWrapper />}
        </CustomMainButton>
      </Box>
      {withdrawalFees ? (
        <Typography className="currency-amount" style={{ marginTop: '30px', float: 'right' }}>
          ***{t('TRANSACTION.WITHDRAWAL_FEES')}: {formatCurrency(withdrawalFees)} {selectedCurrency?.currency?.code}
        </Typography>
      ) : (
        ''
      )}
    </>
  );
};

export default Withdraw;
