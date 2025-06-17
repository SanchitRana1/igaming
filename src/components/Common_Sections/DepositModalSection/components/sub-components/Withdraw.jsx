import React, { useEffect } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useFormikContext, Formik, Form } from 'formik';
import { useTranslation } from 'react-i18next';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';
import AlertIcon from '../../../../../assets/icons/Alert';
import { CommonStyleWrapper, WithdrawWrapper } from './style';
import usePaymentTransactionsHooks from '../../hooks/usePaymentTransactionHook';
import { withdrawValidationSchema } from '../../schema';

const Withdraw = () => {
  const { t } = useTranslation();
  const getCoutry = false;

  const {
    currencyOptions,
    networkOptions,
    allCurrenyTypesLoading,
    getActualAmount,
    convertedAmount,
    handleWithdrawSubmit,
    // selectedCurrency,
    userWallets,
    NumberFieldValidation,
    withdrawCurrency,
    setWithdrawCurrency,
    handleWithdrawCurrency,
  } = usePaymentTransactionsHooks({ getCoutry });

  const initialValues = {
    cryptoCurrencyCode: '',
    networkCode: networkOptions?.[0]?.value || '',
    withdrawalAddress: '',
    withdrawalAmount: '',
    actualAmount: '',
  };
  const filteredWallets = userWallets?.filter((wallet) => wallet?.Currency?.code === withdrawCurrency);
  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <WithdrawWrapper className="withdraw-wrapper">
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={withdrawValidationSchema(t)}
          onSubmit={(values) => handleWithdrawSubmit(values)}
        >
          {({ values, setFieldValue, handleChange, handleBlur, touched, errors }) => (
            <Form autoComplete="off">
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Box className="currency-dropdown-box">
                    <Typography component="label" className="label-text">
                      {t('Withdraw Currency')}
                    </Typography>
                    <CurrencyDropdown
                      btnText="Select Currency"
                      menuItems={currencyOptions}
                      defaultSelected={currencyOptions?.find((c) => c.value === values.cryptoCurrencyCode)}
                      onSelect={(option) => {
                        setFieldValue('cryptoCurrencyCode', option.value, true);
                        setWithdrawCurrency(option.value);
                        handleWithdrawCurrency(option.value, setFieldValue);
                      }}
                    />
                    {touched.cryptoCurrencyCode && errors.cryptoCurrencyCode && (
                      <Typography className="error-text">{errors.cryptoCurrencyCode}</Typography>
                    )}
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Box className="network-dropdown-box">
                    <Typography component="label" className="label-text">
                      {t('Choose Coin Network')}
                    </Typography>
                    <CurrencyDropdown
                      btnText="Select Network"
                      menuItems={networkOptions}
                      defaultSelected={networkOptions?.find((n) => n.value === values.networkCode)}
                      onSelect={(option) => setFieldValue('networkCode', option.value)}
                    />
                    {touched.networkCode && errors.networkCode && (
                      <Typography className="error-text">{errors.networkCode}</Typography>
                    )}
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <CustomTextField
                    inputType="textField"
                    name="withdrawalAddress"
                    inputLabel={t('Withdrawal Address')}
                    placeholder={t('Fill in carefully according to the specific currency')}
                    value={values.withdrawalAddress}
                    onBlur={handleBlur}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Box className="note-text-box warning-box">
                    <AlertIcon />
                    <Typography variant="body1" className="text">
                      {t(
                        'For security purposes, large or suspicious withdrawal may take 1–6 hours for audit process. We appreciate your patience!'
                      )}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <CustomTextField
                    inputType="textField"
                    name="withdrawalAmount"
                    inputLabel={t('Withdraw Amount')}
                    placeholder={t('Withdraw Amount')}
                    value={values.withdrawalAmount}
                    onChange={handleChange}
                    onKeyDown={NumberFieldValidation}
                    onBlur={() => getActualAmount({ values })}
                  />

                  <Box className="currency-amount-btn-box">
                    <CustomButton
                      buttonType="tertiary"
                      fullWidth
                      onClick={() =>
                        setFieldValue(
                          'withdrawalAmount',
                          (Number(filteredWallets[0]?.totalAmount || 0) * 0.2).toFixed(8)
                        )
                      }
                    >
                      Min
                    </CustomButton>
                    <CustomButton
                      buttonType="tertiary"
                      fullWidth
                      onClick={() =>
                        setFieldValue(
                          'withdrawalAmount',
                          (Number(filteredWallets[0]?.totalAmount || 0) * 0.25).toFixed(8)
                        )
                      }
                    >
                      25%
                    </CustomButton>
                    <CustomButton
                      buttonType="tertiary"
                      fullWidth
                      onClick={() =>
                        setFieldValue(
                          'withdrawalAmount',
                          (Number(filteredWallets[0]?.totalAmount || 0) * 0.5).toFixed(8)
                        )
                      }
                    >
                      50%
                    </CustomButton>
                    <CustomButton
                      buttonType="tertiary"
                      fullWidth
                      onClick={() =>
                        setFieldValue('withdrawalAmount', Number(filteredWallets[0]?.totalAmount)?.toFixed(8))
                      }
                    >
                      Max
                    </CustomButton>
                  </Box>

                  <Box className="currency-amount-text-box">
                    <Typography component="span" className="sub-label-text">
                      {t('Min')}:{' '}
                      <Typography component="span" className="highlight-danger">
                        {Number(filteredWallets[0]?.totalAmount)}
                        {filteredWallets[0]?.Currency?.symbol ? (
                          <img alt="" src={filteredWallets[0]?.Currency?.symbol} />
                        ) : (
                          <img alt="" src="/assets/images/stock-images/currency-bitcoin-img.webp" />
                        )}
                      </Typography>
                    </Typography>
                    <Typography component="span" className="sub-label-text">
                      {t('Available')}:{' '}
                      <Typography component="span" className="highlight-success">
                        {Number(filteredWallets[0]?.totalAmount)}

                        <Typography component="span" className="highlight-success">
                          {' '}
                          {filteredWallets[0]?.Currency?.symbol ? (
                            <img alt="" src={filteredWallets[0]?.Currency?.symbol} />
                          ) : (
                            <img alt="" src="/assets/images/stock-images/currency-bitcoin-img.webp" />
                          )}
                        </Typography>
                      </Typography>
                    </Typography>
                  </Box>
                </Grid>

                {/* <Grid item xs={12}>
                  <CustomTextField
                    inputType="textField"
                    name="actualAmount"
                    inputLabel={t('Actual Amount')}
                    placeholder={t('Actual Amount')}
                    value={convertAmountLoading ? t('loading') : values.actualAmount}
                    onChange={handleChange}
                    disabled
                  />
                </Grid> */}

                <Grid item xs={12}>
                  <CustomButton buttonType="primary" type="submit" fullWidth disabled={allCurrenyTypesLoading}>
                    {allCurrenyTypesLoading ? <ThreeDotLoader /> : t('Withdraw')}
                  </CustomButton>
                </Grid>

                <Grid item xs={12}>
                  <Box className="note-text-box success-box">
                    <ExclamationCircleIcon />
                    <Typography variant="body1" className="text">
                      {t(
                        'For security purposes, large or suspicious withdrawal may take 1–6 hours for audit process. We appreciate your patience!'
                      )}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
              <UpdateActualAmount convertedAmount={convertedAmount} />
            </Form>
          )}
        </Formik>
      </WithdrawWrapper>
    </CommonStyleWrapper>
  );
};

export default Withdraw;

const UpdateActualAmount = ({ convertedAmount }) => {
  const { values, setFieldValue } = useFormikContext();
  useEffect(() => {
    if (convertedAmount && values?.withdrawalAmount) {
      setFieldValue('actualAmount', convertedAmount);
    } else {
      setFieldValue('actualAmount', '');
    }
  }, [convertedAmount, values?.withdrawalAmount, setFieldValue]);

  return null;
};
