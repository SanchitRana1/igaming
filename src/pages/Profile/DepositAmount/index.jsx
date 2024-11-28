import React, { useEffect, useState } from 'react';
import { Typography, Grid, Tab, Tabs, Snackbar } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ErrorMessage, Form, Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import InputField from 'components/molecules/Input/InputField';
import { currencyCodeList } from 'constants/currencyCodeList';
import Button from 'components/molecules/Button/index';
// eslint-disable-next-line import/no-extraneous-dependencies
import { QRCodeSVG } from 'qrcode.react';
import {
  depositAmountsRequest,
  depositNetellerAmountsRequest,
  depositCoinPaymentAmountsRequest,
} from 'redux-thunk/thunk/depositAmount.thunk';
import './deposit.scss';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import { paymentProviderRequest } from 'redux-thunk/thunk/paymentProvider.thunk';
import { ReactSelect } from 'components/molecules/ReactSelect/index';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { getAllCurrencyStart } from 'redux-thunk/thunk/gameSetting';
// import PaymentProvider from 'pages/Home/components/PaymentProvider/index';
import { depositAmountSchema, depositSkrillSchema } from './schema';

// const options = [
// 	{ value: 'BTC', label: 'BTC', disabled: true },
// 	{ value: 'ETH', label: 'ETH', disabled: true },
// 	{ value: 'TRX', label: 'TRX', disabled: true },
// 	{ value: 'DOGE', label: 'DOGE', disabled: true },
// ];

const paymentProviderList = {
  paymentProviders: [
    {
      id: "1",
      name: {
        EN: "SKRILL"
      },
      aggregator: "PaySafe",
      description: {
        EN: "SKRILL"
      },
      image: "",
      blockedCountries: [],
      category: "Instant Banking"
    },
    {
      id: "2",
      name: {
        EN: "NETELLER"
      },
      aggregator: "PaySafe",
      description: {
        EN: "NETELLER"
      },
      image: "",
      blockedCountries: [],
      category: "Instant Banking"
    },
    {
      id: "3",
      name: {
        EN: "COINPAYMENT"
      },
      aggregator: "COINPAYMENT",
      description: {
        EN: "COINPAYMENT"
      },
      image: "",
      blockedCountries: [],
      category: "Crypto"
    }
  ]
}

const DepositAmount = () => {
  const [currencyCode, setCurrencyCode] = useState('');
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const currencies = useSelector((state) => state.gameSetting.allCurrencies);
  const { depositsLoading, coinPaymentAddress } = useSelector(
    (state) => state.depositAmount
  );
  const defaultWalletId = user?.user?.wallets?.find(
    (data) => data?.isDefault === true
  )?.id;

  // const { paymentProviderList } = useSelector((state) => state.paymentProvider);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const userCurrencySymbol =
    currencyCodeList[
    currencies?.find((currency) => currency.isDefault)?.code || 'USD'
    ];
  useEffect(() => { }, [coinPaymentAddress]);
  const [activeTab, setActiveTab] = useState('SKRILL');
  // const currenciesData = currencies?.find(
  //   (data) => data?.id === currencyCode?.id
  // );
  const cryptoData = currencies?.filter((crypto) => crypto?.type === 'crypto');
  const providerIds = paymentProviderList?.paymentProviders?.find(
    (provider) => provider.name.EN.toUpperCase() === activeTab
  );

  useEffect(() => {
    setActiveTab(paymentProviderList?.paymentProviders?.[0]?.description?.EN);
  }, [paymentProviderList?.paymentProviders]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  useEffect(() => {
    dispatch(getAllCurrencyStart());
  }, []);
  const checkAmount = (val, prevAmount) => {
    if (`${val}`?.split('.')[1]?.length > 2) {
      return prevAmount;
    }
    return val;
  };
  useEffect(() => {
    dispatch(
      paymentProviderRequest({
        payload: { depositAllowed: true },
      })
    );
  }, []);
  const copyToClipboard = (text) => {
    if (navigator?.clipboard && navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setSnackbarOpen(true);
          setTimeout(() => {
            setSnackbarOpen(false); // Revert button text back to 'Copy Code' after 2 seconds
          }, 2000);
        })
        .catch((err) => {
          console.error('Could not copy text:', err);
        });
    } else {
      // Fallback for browsers that do not support the Clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.top = '0';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setSnackbarOpen(true);
        setTimeout(() => {
          setSnackbarOpen(false); // Revert button text back to 'Copy Code' after 2 seconds
        }, 2000);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Fallback: Oops, unable to copy', err);
      }
      document.body.removeChild(textArea);
    }
  };

  const handleCurrencyCode = (item) => {
    const { id } = item;
    dispatch(
      depositCoinPaymentAmountsRequest({
        payload: {
          currencyId: id,
          providerId: Number(providerIds?.id),
        },
      })
    );
  };

  const handleDepositSubmit = ({ amount, email }, actions) => {
    if (activeTab === 'NETELLER') {
      dispatch(
        depositNetellerAmountsRequest({
          payload: {
            amount: Number(amount),
            walletId: defaultWalletId,
            email,
            providerId: Number(providerIds?.id),
          },
          callBack: actions.resetForm,
        })
      );
    } else if (activeTab === 'SKRILL') {
      dispatch(
        depositAmountsRequest({
          payload: {
            amount: Number(amount),
            walletId: defaultWalletId,

            providerId: Number(providerIds?.id),
          },
          callBack: actions.resetForm,
        })
      );
    }
    // else if (activeTab === 'COINPAYMENT') {
    // 	dispatch(
    // 		depositCoinPaymentAmountsRequest({
    // 			payload: {
    // 				currencyId: currenciesData?.id,
    // 				providerId: Number(providerIds?.id),
    // 			},
    // 		})
    // 	);
    // }
  };
  let depositText = '';
  if (activeTab === 'SKRILL') {
    depositText = `${t('allChains')} ${t('deposit')}`;
  } else if (activeTab === 'NETELLER') {
    depositText = `${t('neteller')} ${t('deposit')}`;
  } else if (activeTab === 'COINPAYMENT') {
    depositText = `${t('coinPayment')} ${t('deposit')}`;
  }

  return (
    <>
      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        aria-label="input tabs example"
      >
        <ul
          className="nav nav-pills  horizontal-theme-tabs gap-2 mt-3"
          id="pills-tab"
          role="tablist"
        >
          {paymentProviderList?.paymentProviders?.map((providerList) => (
            <li className="nav-item" role="presentation">
              <Tab
                // className="nav-link active btn btn-secondary"
                className={`${providerList?.name?.EN === activeTab
                  ? 'nav-link active'
                  : 'nav-link'
                  }`}
                id="pills-all-chains-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-all-chains"
                role="tab"
                aria-controls="pills-all-chains"
                aria-selected="true"
                label={providerList?.name?.EN}
                onClick={() => setActiveTab(providerList?.name?.EN)}
              />
            </li>
          ))}
          {/* Hide now for neteller deposite button */}
          {/* <li className="nav-item" role="presentation">

						<Tab
							className="nav-link"
							id="pills-btc-tab"
							data-bs-toggle="pill"
							data-bs-target="#pills-btc"
							label={t('neteller')}
							role="tab"
							aria-controls="pills-btc"
							aria-selected="false"
							onClick={() => setActiveTab(1)}
						/>
					</li> */}
        </ul>
      </Tabs>
      <Grid className="profile-card-wrap">
        <div className="balance-tabs">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" mt={2} mb={1}>
              {depositText}
            </Typography>
            {providerIds?.image && (
              <img
                src={providerIds?.image}
                alt=""
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '30px',
                }}
              />
            )}
          </div>

          <Formik
            enableReinitialize
            initialValues={{
              amount: 0,
              email: '',
              address: coinPaymentAddress?.networkAddress || '',
            }}
            validationSchema={
              activeTab === 'NETELLER'
                ? depositAmountSchema(t)
                : depositSkrillSchema(t)
            }
            onSubmit={(formData, actions) =>
              handleDepositSubmit(formData, actions)
            }
          >
            {({ values, setFieldValue, handleSubmit, handleBlur }) => (
              <Form autoComplete="off">
                <Grid className="wagerSection">
                  {activeTab === 'SKRILL' || activeTab === 'NETELLER' ? (
                    <Grid
                      container
                      display="flex"
                      spacing={{ xs: '0', sm: '2' }}
                      alignItems="center"
                      marginBottom="10px"
                      className="wagerInputs"
                    >
                      <Grid item xs={12} sm={3}>
                        <Typography>{t('amount')}</Typography>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        sm={6}
                        className="inputIcon"
                        spacing={2}
                      >
                        <Typography>{userCurrencySymbol}</Typography>
                        <InputField
                          labeltext={`${userCurrencySymbol}`}
                          name="amount"
                          type="number"
                          placeholder={t('enterAmount')}
                          value={values.amount}
                          onChange={(e) => {
                            setFieldValue(
                              'amount',
                              checkAmount(e.target.value, values.amount)
                            );
                          }}
                          onBlur={handleBlur}
                        />
                        <ErrorMessage
                          component="div"
                          name="amount"
                          className="color-red text-danger login-input  ms-2 d-flex"
                        />
                      </Grid>
                    </Grid>
                  ) : (
                    ''
                  )}
                  <Grid
                    container
                    display="flex"
                    spacing={{ xs: '0', sm: '2' }}
                    alignItems="center"
                    marginBottom="10px"
                    className="wagerInputs"
                    justifyContent="start"
                  >
                    {activeTab === 'NETELLER' ? (
                      <>
                        <Grid item xs={12} sm={3}>
                          <Typography>{t('Email')}</Typography>
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sm={6}
                          className="inputIcon"
                          spacing={2}
                        >
                          <Typography>@</Typography>

                          <InputField
                            labeltext={`${userCurrencySymbol}`}
                            name="email"
                            type="text"
                            placeholder={t('Enter Email')}
                            value={values.email}
                            onChange={(e) => {
                              setFieldValue('email', e.target.value);
                            }}
                            onBlur={handleBlur}
                          />
                          <ErrorMessage
                            component="div"
                            name="email"
                            className="color-red text-danger login-input  ms-2 d-flex"
                          />
                        </Grid>{' '}
                      </>
                    ) : (
                      ''
                    )}
                    {activeTab === 'COINPAYMENT' ? (
                      <>
                        <Grid
                          container
                          display="flex"
                          spacing={{ xs: '0', sm: '2' }}
                          alignItems="center"
                          marginBottom="10px"
                          className="wagerInputs"
                          justifyContent="start"
                        >
                          <Grid item xs={12} sm={3}>
                            <Typography>{t('Currency')}</Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sm={6}
                            className="inputIcon"
                            spacing={2}
                          >
                            <ReactSelect
                              options={[
                                ...(cryptoData?.flatMap(
                                  ({ name, code, id }) => ({
                                    label: name,
                                    value: code,
                                    id,
                                  })
                                ) || []),
                                { value: 'BTC', label: 'BTC', disabled: true },
                                { value: 'ETH', label: 'ETH', disabled: true },
                                { value: 'TRX', label: 'TRX', disabled: true },
                                {
                                  value: 'DOGE',
                                  label: 'DOGE',
                                  disabled: true,
                                },
                              ]}
                              className="selectProvider"
                              classNamePrefix="selectProvider"
                              placeholder="Select Currency"
                              value={currencyCode}
                              isOptionDisabled={(option) => option.disabled}
                              onChange={(item) => {
                                setCurrencyCode(item);
                                handleCurrencyCode(item);
                              }}
                            />
                          </Grid>
                        </Grid>
                        <Grid
                          container
                          display="flex"
                          spacing={{ xs: '0', sm: '2' }}
                          alignItems="center"
                          marginBottom="10px"
                          className="wagerInputs"
                          justifyContent="start"
                        >
                          <Grid item xs={12} sm={3}>
                            <Typography>{t('address')}</Typography>
                          </Grid>
                          <Grid xs={12} sm={6}>
                            <Grid className="inputIcon" spacing={2}>
                              <InputField
                                name="address"
                                className="referral_input"
                                type="text"
                                id="textToCopy"
                                placeholder={t('address')}
                                value={values.address}
                                onBlur={handleBlur}
                                disabled
                              />
                              <ErrorMessage
                                component="div"
                                name="address"
                                className="color-red text-danger login-input  ms-2 d-flex"
                              />
                              <Button
                                disabled={depositsLoading}
                                type="button"
                                className="btn btn-secondary referral_copy_btn"
                                onClick={() => copyToClipboard(values.address)}
                              >
                                {!snackbarOpen && <ContentCopyIcon />}
                                {snackbarOpen ? 'Copied!' : ''}
                              </Button>
                            </Grid>

                            <Snackbar
                              open={snackbarOpen}
                              autoHideDuration={1000}
                              onClose={() => setSnackbarOpen(false)}
                              message="Copied to clipboard"
                            />
                          </Grid>
                        </Grid>
                        {coinPaymentAddress?.networkAddress ? (
                          <Grid
                            container
                            display="flex"
                            spacing={{ xs: '0', sm: '2' }}
                            alignItems="center"
                            marginBottom="10px"
                            className="wagerInputs"
                            justifyContent="center"
                            style={{ marginTop: '20px' }}
                          >
                            <Grid xs={12} sm={2}>
                              <QRCodeSVG
                                value={coinPaymentAddress?.networkAddress}
                                className="qr_code"
                              />
                            </Grid>
                          </Grid>
                        ) : null}
                      </>
                    ) : null}
                    {activeTab === 'SKRILL' || activeTab === 'NETELLER' ? (
                      <Grid
                        xs={12}
                        sx={{ display: 'flex', justifyContent: 'flex-end' }}
                      >
                        <Button
                          disabled={depositsLoading}
                          type="button"
                          className="btn btn-secondary"
                          onClick={handleSubmit}
                          buttonlabel={
                            depositsLoading ? (
                              <Loader variant={LOADER_HANDLER_TYPES.submit} />
                            ) : (
                              <span>{t('deposit')}</span>
                            )
                          }
                        />
                      </Grid>
                    ) : null}
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </div>
        {/* <PaymentProvider /> */}
      </Grid>
    </>
  );
};

export default React.memo(DepositAmount);
