/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { PropTypes } from 'prop-types';
import { Box, Button, CircularProgress } from '@mui/material';
import PhoneInput from 'react-phone-input-2';
import { useTranslation } from 'react-i18next';
import 'react-phone-input-2/lib/style.css';
import { useSelector } from 'react-redux';
import InputField from 'components/molecules/Input/InputField';
import { ReactSelect } from 'components/molecules/ReactSelect/index';
import RowRadioButtons from 'components/molecules/RadioInput/index';
import ErrorMessage from 'components/layout/ErrorMessage/index';
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from 'dayjs';

const BasicStep = (props) => {
  const { i18n } = useTranslation();
  // const { languageData } = useSelector(state => state?.language)
  const { allCurrencies, languages } = useSelector(
    (state) => state?.gameSetting
  );
  const { countryList } = useSelector((state) => state.sportbook.userProfile);

  const { regFields, signupLoading } = useSelector((state) => state.sportbook.signup);


  const {
    handleSubmit,
    previousPage,
    values,
    handleBlur,
    handleChange,
    setFieldValue,
    isRequired,
    setFieldTouched,
    setIsPassValid,
  } = props;
  const { t } = useTranslation();
  const showStar = (fieldName) =>
    fieldName === 2 && <span className="text-danger">&nbsp;*&nbsp;</span>;

  // const selCountry = countryList?.find(
  //   ({ code }) => code === values?.countryCode
  // );
  // const selectedCountry = selCountry
  //   ? { label: selCountry?.name, value: selCountry?.code }
  //   : '';
  const selCurrency = allCurrencies?.find(
    ({ code }) => code === values?.currencyCode
  );
  const selectedCurrency = selCurrency
    ? { label: selCurrency?.name, value: selCurrency?.code }
    : '';
  const selLanguage =
    Object.keys(languages || {}) &&
    Object.keys(languages || {})?.length &&
    Object.keys(languages)?.find((code) => code === values?.preferredLanguage);
  const selectedLanguage = selLanguage
    ? { label: languages[selLanguage], code: selLanguage }
    : '';
  return (
    <div style={{ color: 'white' }}>
      {regFields && (
        <>
          <div className="signup-form-detail row">
            {regFields?.firstName !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="firstName"
                  type="text"
                  id="firstname1"
                  aria-describedby="emailHelp"
                  placeholder={t('firstNamePlaceholder')}
                  value={values.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  haslabel="yes"
                  required={isRequired(regFields.firstName)}
                  labeltext={t('signupFirstName')}
                  className="form-control shadow-none"
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="firstName"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.lastName !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="lastName"
                  type="text"
                  id="secondname2"
                  placeholder={t('lastNamePlaceholder')}
                  aria-describedby="emailHelp"
                  value={values.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  haslabel="yes"
                  required={isRequired(regFields.lastName)}
                  labeltext={t('profileLname')}
                  className="form-control shadow-none"
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="lastName"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.dateOfBirth !== 0 && (
              <div className="form-group col-lg-6 col-sm-12 d-flex flex-column">
                <label htmlFor="DOB" className='form-label'>
                  DATE OF BIRTH
                  {showStar(regFields.dateOfBirth)}
                </label>
                <LocalizationProvider
                  dateAdapter={AdapterDayjs}
                  adapterLocale={i18n?.language || "en"}
                >
                  <DesktopDatePicker
                    // inputFormat="DD/MM/YYYY"
                    id="start-date"
                    value={dayjs(values.dateOfBirth)}
                    onChange={(date) => {
                      if (date) {
                        setFieldValue('dateOfBirth', date)
                      }
                    }}
                    renderInput={(params) => {
                      const { inputProps } = params;
                      inputProps.placeholder = t("TRANSACTIONS.FROM_DATE");

                      return (
                        <div >
                          {/* {dateValue?.startDate && (
                            <p>{t("TRANSACTIONS.FROM_DATE_RESULT")}</p>
                          )} */}

                          <InputField
                            {...params} className="form-control shadow-none" />
                        </div>
                      );
                    }}
                    disablePast={false}
                    disableFuture
                    slotProps={{
                      layout: {
                        sx: {
                          backgroundColor: '#121C27',
                        }
                      },
                      textField: {
                        sx: { backgroundColor: '#121C27' }
                      },
                    }}
                  />
                </LocalizationProvider>

                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="dateOfBirth"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.address !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="address"
                  type="text"
                  id="address"
                  placeholder={t('addressPlaceholder')}
                  aria-describedby="emailHelp"
                  value={values.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  haslabel="yes"
                  required={isRequired(regFields.address)}
                  labeltext={t('signupAddress')}
                  className="form-control shadow-none"
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="address"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.phone !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <label htmlFor="phone">
                  {t('profilePhone')}

                  {showStar(regFields.phone)}
                </label>

                <PhoneInput
                  name="phone"
                  type="text"
                  aria-describedby="emailHelp"
                  alwaysDefaultMask={false}
                  enableSearch
                  placeholder={t('phonePlaceholder')}
                  enableLongNumbers
                  country="us"
                  onChange={(phone, code) => {
                    // eslint-disable-next-line no-param-reassign
                    code = String(code?.dialCode);
                    const newPhone = phone.substring(code.length);
                    let isPhoneNotValid = true;

                    const newCode = `+${code}`;
                    setFieldValue('phone', newPhone);
                    setFieldValue('phoneCode', newCode);
                    if (!(newPhone?.length > 15 || newPhone?.length < 5)) {
                      isPhoneNotValid = false;
                    }
                    if (newPhone?.charAt(0) === '0' || isPhoneNotValid) {
                      setIsPassValid(false);
                    } else {
                      setIsPassValid(true);
                    }
                  }}
                  onBlur={() => setFieldTouched('phone', true)}
                  buttonStyle={{ backgroundColor: '#22214b' }}
                  inputStyle={{ width: '100%' }}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="phone"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.address !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="city"
                  type="text"
                  placeholder={t('cityPlaceholder')}
                  id="city"
                  aria-describedby="emailHelp"
                  value={values.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  haslabel="yes"
                  required={isRequired(regFields.address)}
                  labeltext={t('signupCity')}
                  className="form-control shadow-none"
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="city"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.address !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="zipCode"
                  type="number"
                  placeholder={t('postCodePlaceholder')}
                  id="zipCode"
                  aria-describedby="emailHelp"
                  value={values.zipCode}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  haslabel="yes"
                  required={isRequired(regFields.address)}
                  labeltext={t('signupPostcode')}
                  className="form-control shadow-none"
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="zipCode"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            <div className="form-group col-lg-6 col-sm-12">
              <label htmlFor="countryCode" className='form-label'>
                COUNTRY
                {showStar(regFields.countryCode)}
              </label>

              <ReactSelect
                options={countryList?.flatMap(({ name, code }) => ({
                  label: name,
                  value: code,
                }))}
                placeholder="Select Country Code"
                onChange={(item) => {
                  setFieldValue('countryCode', item?.value || '');
                }}
                isClearable
              />
              <div
                style={{
                  minHeight: '14px',
                  position: 'relative',
                }}
              >
                <ErrorMessage
                  component="div"
                  name="countryCode"
                  className="error-message"
                />
              </div>
            </div>

            {regFields?.currencyCode !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <label htmlFor="currencyCode">
                  {t('signupCurrency')}
                  {showStar(regFields.currencyCode)}
                </label>

                <ReactSelect
                  options={allCurrencies?.flatMap(({ name, code }) => ({
                    label: name,
                    value: code,
                  }))}
                  placeholder="Select Currency Code"
                  value={selectedCurrency || []}
                  onChange={(item) => {
                    setFieldValue('currencyCode', item.value);
                  }}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="currencyCode"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.preferredLanguage !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <label htmlFor="prefferedlanguage">
                  Preferred Language
                  {regFields?.preferredLanguage === 2
                    ? showStar(regFields.preferredLanguage)
                    : ''}
                </label>

                <ReactSelect
                  options={
                    Object.keys(languages)?.length &&
                    Object.keys(languages)?.map((code) => {
                      const temp = {};
                      temp.label = languages[code];
                      temp.value = code;
                      return temp;
                    })
                  }
                  placeholder="Select Preffered Language"
                  value={selectedLanguage || []}
                  onChange={(item) => {
                    setFieldValue('preferredLanguage', item.value);
                  }}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="preferredLanguage"
                    className="error-message"
                  />
                </div>
              </div>
            )}

            {regFields?.gender !== 0 && (
              <div className="form-group 0 col-lg-6 col-sm-12 d-flex flex-column">
                <label htmlFor="gender" className='form-label'>
                  GENDER
                  {showStar(regFields.gender)}
                </label>

                <RowRadioButtons
                  value={values.gender}
                  onChange={(e) => {
                    setFieldValue('gender', e.target.value);
                  }}
                  options={[
                    { value: 'male', label: `${t('signupMan')}` },
                    { value: 'female', label: `${t('signupWomen')}` },
                    { value: 'other', label: `${t('signupOther')}` },
                  ]}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="gender"
                    className="error-message"
                  />
                </div>
              </div>
            )}
          </div>
          <Box className="auth-btn-wrap">
            <Button
              type="button"
              className="btn btn-primary previous"
              onClick={previousPage}
            >
              {t('prevBtn')}
            </Button>
            <Button
              onClick={() => handleSubmit}
              className="btn btn-primary"
              type="submit"
              style={{ float: 'right', width: '120px' }}
            >
              {signupLoading ? (
                <CircularProgress size="1rem" style={{ 'color': 'black' }} />
              ) : (
                t('signupRegisterBtn')
              )}
            </Button>
          </Box>
        </>
      )}
    </div>
  );
};
BasicStep.propTypes = {
  handleSubmit: PropTypes.func.isRequired,
  previousPage: PropTypes.func.isRequired,
  values: PropTypes.shape({
    countryCode: PropTypes.string,
    currencyCode: PropTypes.string,
    preferredLanguage: PropTypes.string,
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    dateOfBirth: PropTypes.string,
    address: PropTypes.string,
    city: PropTypes.string,
    zipCode: PropTypes.string,
    gender: PropTypes.string,
  }).isRequired,
  handleBlur: PropTypes.func.isRequired,
  handleChange: PropTypes.func.isRequired,
  setFieldValue: PropTypes.func.isRequired,
  isRequired: PropTypes.bool.isRequired,
  setFieldTouched: PropTypes.func.isRequired,
  setIsPassValid: PropTypes.func.isRequired,
  // isSignupLoading: PropTypes.bool.isRequired,
};
export default BasicStep;
