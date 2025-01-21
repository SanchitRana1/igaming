/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { Box, Grid, IconButton, InputAdornment, MenuItem, Typography } from '@mui/material';
import QRCode from 'qrcode.react';
import { CurrencyWrapper } from '../../style';
import useDeposit from './useDeposit';
import { BitcoinIcon, CopyIcon } from '../../../../../assets/icons';
import { CustomSelect, CustomTextField } from '../../../../common-ui/CustomFormInputs/CustomFormInputs';
import { CustomMainButton, CustomMainDarkButton } from '../../../../common-ui/CustomButtons/CustomButton';
import { formatCurrency } from '../../../../../helpers/helper';
import { SubmitLoaderWrapper } from '../style';

const Deposit = () => {
  const {
    t,
    userWallets,
    walletId,
    selectedCurrency,
    errorMsg,
    submit,
    handleCurrencyChange,
    loading,
    generatedQrCode,
    handleCopy,
    bonusCode,
    handleBonusCodeChange,
    handleBonusCodeVerification,
    walletIdValidationAmt,
    depositFees,
    bonusApplicationNoteDetails,
  } = useDeposit();

  const address = selectedCurrency?.paymentAddress || generatedQrCode;
  const [qrCodeText, setQRCodeText] = useState('');

  useEffect(() => {
    if (address) {
      switch (selectedCurrency?.currency?.code) {
        case 'BTC':
          setQRCodeText(`bitcoin:${address}`);
          break;
        case 'ETH':
          setQRCodeText(`ethereum:${address}`);
          break;
        case 'USDTT':
          setQRCodeText(`usdtt:${address}`);
          break;
        case 'USDTE':
          setQRCodeText(`usdte:${address}`);
          break;
        default:
          setQRCodeText(address);
      }
    }
  }, [address, selectedCurrency]);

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
      <Typography variant="span" className="select-label" style={{ color: '#FFBB4C' }}>
        {t('TRANSACTION.DEPOSIT_NOTE')} {walletIdValidationAmt} {t('TRANSACTION.FOR_SUCCESSFULL_PAYMENT')}
      </Typography>

      <Box className="address-wrapper fund-amount-wrapper">
        <Typography variant="span" className="select-label">
          {t('TRANSACTION.DEPOSIT_BONUS_CODE')}
        </Typography>
        <CustomTextField
          fullWidth
          error={!!errorMsg?.bonusCode}
          label={errorMsg?.bonusCode}
          value={bonusCode}
          onChange={(e) => handleBonusCodeChange(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <CustomMainDarkButton position="end" onClick={() => handleBonusCodeVerification()}>
                  {t('TRANSACTION.VERIFY_CODE')}
                </CustomMainDarkButton>
              </InputAdornment>
            ),
          }}
        />

        {bonusApplicationNoteDetails ? (
          <Typography variant="span" className="select-label" style={{ color: '#FFBB4C' }}>
            {/* {bonusApplicationNoteDetails} */}
            {`${bonusApplicationNoteDetails?.title} ${t('TRANSACTION.BONUS_NOTE_AMOUNT_PREFIX')} ${bonusApplicationNoteDetails?.minDeposit} ${selectedCurrency?.currency?.code} ${t('TRANSACTION.BONUS_NOTE_AMOUNT_POSTFIX')}`}
          </Typography>
        ) : (
          ''
        )}
      </Box>
      {!selectedCurrency?.paymentAddress && !generatedQrCode && (
        <Grid item xs={12}>
          <CustomMainButton className="withdraw-btn" disabled={loading} onClick={submit}>
            {!loading ? t('HEADER.GENERATE_ADDRESS') : <SubmitLoaderWrapper />}
          </CustomMainButton>
        </Grid>
      )}
      {address && qrCodeText && (
        <>
          <Box className="address-wrapper">
            <Typography className="select-label">{t('TRANSACTION.YOUR_PAYMENT_ADDRESS')}</Typography>
            <Box className="deposit-address">
              <Typography className="h6" style={{ userSelect: 'text', marginRight: '8px' }}>
                {address}
              </Typography>
              <IconButton onClick={() => handleCopy()}>
                <CopyIcon />
              </IconButton>
            </Box>
          </Box>
          <Box className="deposit-bar-code">
            <QRCode id="qrCodeEl" size={150} value={qrCodeText} fgColor="#fff" bgColor="#000" />
            {/* <QRCode value={qrCodeText} size={256} fgColor="#000000" bgColor="#ffffff" /> */}
          </Box>
        </>
      )}
      {depositFees ? (
        <Typography className="currency-amount" style={{ marginTop: '30px', float: 'right' }}>
          ***{t('TRANSACTION.DEPOSIT_FEES')}: {formatCurrency(depositFees)} USD
        </Typography>
      ) : (
        ''
      )}
    </>
  );
};

export default Deposit;
