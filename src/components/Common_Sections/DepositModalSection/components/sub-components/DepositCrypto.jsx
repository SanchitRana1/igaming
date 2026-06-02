import React, { useRef, useEffect } from 'react';
import { Box, Grid, Typography, useMediaQuery, useTheme } from '@mui/material';
import { Formik, Form } from 'formik';
import { QRCodeSVG } from 'qrcode.react';
import { useTranslation } from 'react-i18next';

import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import BonusDropdown from '../child-components/BonusDropdown';
import CustomChip from '../../../../Common_UI/CustomChip/CustomChip';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CopyIcon from '../../../../../assets/icons/Copy';
import ChevronDownIcon from '../../../../../assets/icons/Chevron-Down';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';

import usePaymentTransactionsHooks from '../../hooks/usePaymentTransactionHook';
import { depositValidationSchema } from '../../schema';
import { CommonStyleWrapper, DepositWrapper } from './style';
import { openSuccessToaster } from '../../../../../network/interceptors/handlers/toaster.helpers';
import { copyToClipboard, formatCurrency } from '../../../../../helpers/helper';

const DepositCrypto = ({ handleClose, claimingWelcomeBonus }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const visibleCurrencyCount = isMobile ? 2 : 3;
  const getCountry = false;

  const {
    handleDeposit,
    isDepositLoading,
    payAddress,
    currencyOptions,
    networkOptions,
    // selectedCurrency,
    transactionLimit,
    depositCurrency,
    handleCopyCode,
    handleCurrency,
    handleNetworkCurrency,
    generateDepositAddress,
    setDepositBonusSelection,
    userData,
  } = usePaymentTransactionsHooks({ getCoutry: getCountry, handleClose, currentRef: 'deposit' });

  const isNewUser = !!userData?.newUser;
  const referredCode = userData?.referId;
  const showPromocode = referredCode === null;
  const depositInitialValues = {
    // cryptoCurrencyCode: depositCurrency || '',
    // cryptoCurrencyCode: '',
    currencyCode: depositCurrency || 'SOL',
    networkCode:
      networkOptions?.find((item) => item.value && item.label.toLowerCase().includes('sol'))?.value ||
      networkOptions?.[0]?.value ||
      '',
    bonusType: isNewUser && claimingWelcomeBonus ? 'welcome' : '',
    // networkCode: '',
  };

  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  // This allows us to open the dropdown when the chip is clicked
  const currencyDropdownRef = useRef();
  const hasInitialized = useRef(false);
  const handleCurrencyRef = useRef(handleCurrency);

  // Update the ref whenever handleCurrency changes
  useEffect(() => {
    handleCurrencyRef.current = handleCurrency;
  }, [handleCurrency]);

  const handleChipClick = (e) => {
    currencyDropdownRef.current?.openMenu(e);
  };

  useEffect(() => {
    if (currencyOptions?.length > 0 && !hasInitialized.current && depositCurrency === 'SOL') {
      hasInitialized.current = true;
      const mockSetFieldValue = async () => {};
      const mockValues = {
        currencyCode: 'SOL',
        networkCode: '',
        bonusType: isNewUser && claimingWelcomeBonus ? 'welcome' : '',
      };
      handleCurrencyRef.current('SOL', mockValues, mockSetFieldValue, { skipGenerate: false });
    }
  }, [currencyOptions, depositCurrency]);

  const handleCopyToClipboard = (text) => {
    if (copyToClipboard(text)) {
      openSuccessToaster({ message: t('AmountCopied') });
    }
  };

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <DepositWrapper className="deposit-wrapper">
        <Formik
          enableReinitialize
          validateOnBlur
          validateOnChange
          initialValues={depositInitialValues}
          validationSchema={depositValidationSchema(t)}
          onSubmit={(values) => handleDeposit(values)}
        >
          {({ values, setFieldValue, setFieldTouched, validateForm, touched, errors }) => (
            <Form autoComplete="off">
              <Box className="multi-currencies-box">
                {currencyOptions.slice(0, visibleCurrencyCount).map((currency) => (
                  <CustomChip
                    key={currency.value}
                    chipType={currency.value === values.currencyCode ? 'secondary' : 'primary'}
                    avatar={<img src={currency.icon} alt={currency.label} />}
                    label={currency.label}
                    onClick={async (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      // Only call handleCurrency if it's a different currency
                      if (currency.value !== values.currencyCode) {
                        setFieldTouched('currencyCode', true, false);
                        await handleCurrency(currency.value, values, setFieldValue);
                        await validateForm();
                      }
                    }}
                  />
                ))}

                {currencyOptions?.length > visibleCurrencyCount && (
                  <CustomChip
                    chipType="primary"
                    avatar={
                      <Box className="img-box">
                        {currencyOptions?.slice(0, visibleCurrencyCount).map((c, idx) => (
                          <img key={idx} src={c.icon} alt={c.label} />
                        ))}
                      </Box>
                    }
                    label={
                      <>
                        {t('Currency')} <ChevronDownIcon className="dropdown-icon" />
                      </>
                    }
                    className="more-currencies-chip"
                    onClick={handleChipClick}
                  />
                )}
              </Box>

              <Grid container spacing={1}>
                {/* <Grid item us={12}>
                  <Box className="add-currency-box">
                    <Typography variant="body1" className="add-currency-text">
                      Didn&#39;t see your currency?
                    </Typography>

                    <Box className="add-new-currency-dropdown-box">
                      <CurrencyDropdown
                        buttonType="textButton"
                        btnText={t('Add here')}
                        menuItems={currencyOptions}
                        showSelectedText={false}
                        onSelect={async (option) => {
                          setFieldTouched('currencyCode', true, false);
                          await handleCurrency(option.value, values, setFieldValue);
                          await validateForm();
                        }}
                      />
                    </Box>
                  </Box>
                </Grid> */}

                <Grid item us={12}>
                  <Box className="currency-dropdown-box">
                    <Typography component="label" className="label-text">
                      {t('DepositCurrency')}
                    </Typography>

                    <CurrencyDropdown
                      ref={currencyDropdownRef}
                      btnText={t('SelectCurrency')}
                      menuItems={currencyOptions}
                      defaultSelected={currencyOptions.find((c) => c.value === values.currencyCode)}
                      onSelect={async (option) => {
                        // Only call handleCurrency if it's a different currency
                        if (option.value !== values.currencyCode) {
                          setFieldTouched('currencyCode', true, false);
                          await handleCurrency(option.value, values, setFieldValue);
                          await validateForm();
                        }
                      }}
                    />

                    {touched.currencyCode && errors.currencyCode && (
                      <Typography className="error-text">{errors.currencyCode}</Typography>
                    )}
                  </Box>
                </Grid>

                {networkOptions.length > 0 && (
                  <Grid item us={12}>
                    <Box className="network-dropdown-box">
                      <Typography component="label" className="label-text">
                        {t('ChooseCoinNetwork')}
                      </Typography>

                      <CurrencyDropdown
                        btnText={t('SelectNetwork')}
                        menuItems={networkOptions}
                        defaultSelected={networkOptions.find((n) => n.value === values.networkCode)}
                        onSelect={(option) => handleNetworkCurrency(option.value, values, setFieldValue)}
                      />

                      {errors.networkCode && <Typography className="error-text">{errors.networkCode}</Typography>}
                    </Box>
                  </Grid>
                )}

                {environment !== 'production' && isNewUser && (
                  <Grid item us={12}>
                    <Box className="bonus-dropdown-box">
                      <Typography component="label" className="label-text">
                        {t('ChooseYourBonus')}
                        <Typography component="span" className="input-sub-label-text">
                          {t('MinDeposit')}: 10.00 USDT
                        </Typography>
                      </Typography>

                      <BonusDropdown
                        claimingWelcomeBonus={claimingWelcomeBonus}
                        btnText={t('SelectBonus')}
                        menuItems={currencyOptions}
                        defaultSelected={null}
                        onSelect={() => {
                          // Handle bonus selection - this should not call handleCurrency
                          // TODO: Implement proper bonus handling logic here
                          // For now, we'll just prevent the duplicate currency API call
                        }}
                        isNewUser={isNewUser}
                        showPromocode={showPromocode}
                        onApplyBonus={(bonusType, code) => {
                          setDepositBonusSelection(bonusType, code);
                          generateDepositAddress({
                            mainCurrency: values?.currencyCode,
                            currencyCode: values?.networkCode || values?.currencyCode,
                            bonusType,
                            code,
                          });
                        }}
                      />
                    </Box>
                  </Grid>
                )}

                {/* <Grid item us={12}>
                  <Box className="note-text-box warning-box" sx={{ alignItems: 'center !important' }}>
                    <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="Currency" />
                    <Typography variant="body1" className="text">
                      {t('Get extra')} <Typography component="span">100%</Typography> {t('bonus')} +{' '}
                      <Typography component="span">100 FS</Typography> {t('on minimum of')}{' '}
                      <Typography component="span">
                        {transactionLimit?.min_amount} {transactionLimit?.currency_from?.toUpperCase()}
                      </Typography>{' '}
                      {t('deposit')}.
                    </Typography>
                  </Box>
                </Grid> */}

                {isDepositLoading ? (
                  <Grid item us={12}>
                    <ThreeDotLoader />
                  </Grid>
                ) : (
                  values.currencyCode &&
                  payAddress && (
                    <Grid item us={12}>
                      <Grid container spacing={1}>
                        <Grid item us={12} md={3}>
                          <Box className="qr-code-box">
                            <QRCodeSVG value={payAddress} />
                          </Box>
                        </Grid>

                        <Grid item us={12} md={9}>
                          <Box className="deposit-address-box">
                            <Typography component="label" className="label-text">
                              {t('DepositAddress')}
                            </Typography>
                            <Typography className="address-text">{payAddress}</Typography>
                            <CustomButton
                              buttonType="primary"
                              startIcon={<CopyIcon />}
                              onClick={() => handleCopyCode(payAddress)}
                            >
                              {t('CopyAddress')}
                            </CustomButton>
                          </Box>
                        </Grid>
                      </Grid>
                    </Grid>
                  )
                )}

                {transactionLimit?.currency_from && transactionLimit?.min_amount && (
                  <Grid item us={12}>
                    <Box className="note-text-box success-box">
                      <ExclamationCircleIcon />
                      {/* <Typography variant="body1" className="text">
                        <Typography variant="body1" className="text">
                        {t('Get extra')} <Typography component="span">100%</Typography> {t('bonus')} +{' '}
                        <Typography component="span">100 FS</Typography> {t('on minimum of')}{' '}
                        <Typography component="span">
                          {transactionLimit?.min_amount} {transactionLimit?.currency_from?.toUpperCase()}
                        </Typography>{' '}
                        {t('deposit')}.
                      </Typography>
                        {`Send only ${transactionLimit?.currency_from?.toUpperCase()} to this deposit address. Transfers below ${transactionLimit?.min_amount} ${transactionLimit?.currency_from?.toUpperCase()} ( ${transactionLimit?.fiat_equivalent} USD ) will not be credited.`}
                      </Typography> */}
                      <Typography variant="body1" className="text">
                        {t('SendOnly')}{' '}
                        <Typography
                          variant="body1"
                          component="span"
                          style={{ color: 'inherit', cursor: 'pointer' }}
                          className="text bold"
                        >
                          {values?.currencyCode?.toUpperCase()}{' '}
                          {values?.networkCode.replace(values?.currencyCode, '').trim()?.toUpperCase()}
                        </Typography>{' '}
                        {t('ToThisDepositAddress')}
                        <Typography
                          variant="body1"
                          component="span"
                          className="text"
                          style={{ color: 'inherit', cursor: 'pointer' }}
                          onClick={() => handleCopyToClipboard(transactionLimit?.min_amount)}
                        >
                          {' '}
                          {(() => {
                            const crypto = values?.currencyCode?.toLowerCase();
                            const isUsdCurrency = ['usdt', 'usdc'].includes(crypto);
                            return formatCurrency(transactionLimit?.min_amount, isUsdCurrency ? 2 : undefined);
                          })()}
                        </Typography>{' '}
                        {values?.currencyCode?.toUpperCase()}{' '}
                        {values?.networkCode.replace(values?.currencyCode, '').trim()?.toUpperCase()} ( $
                        <Typography
                          variant="body1"
                          component="span"
                          className="text"
                          style={{ color: 'inherit', cursor: 'pointer' }}
                          onClick={() => handleCopyToClipboard(transactionLimit?.fiat_equivalent)}
                        >
                          {' '}
                          {formatCurrency(transactionLimit?.fiat_equivalent, 2)} )
                        </Typography>{' '}
                        {t('WillNotBeCredited')}.
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </Form>
          )}
        </Formik>
      </DepositWrapper>
    </CommonStyleWrapper>
  );
};

export default DepositCrypto;
