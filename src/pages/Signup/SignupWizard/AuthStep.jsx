/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import { PropTypes } from 'prop-types';
// import HtmlParser from 'react-html-parser';
// import {useNavigate} from "react-router-dom"
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Radio from '@mui/material/Radio';
import InputField from 'components/molecules/Input/InputField';
import Button from 'components/molecules/Button/index';
import { CircularProgress } from '@mui/material';
import ErrorMessage from 'components/layout/ErrorMessage/index';
// import { setShowUserSignupPopup } from '../../../redux-saga/redux/signup/index';

const AuthStep = (props) => {
  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    errors,
    touched,
    // setAcceptConditions,
    // acceptConditions,
    isRequired,
    isCheckLoading,
  } = props;
  // const { languageData } = useSelector(state => state?.language)

  const { regFields } = useSelector((state) => state.sportbook.signup);
  const { t } = useTranslation();
  // const navigate = useNavigate()
  // const dispatch = useDispatch()
  // const acceptAllAction = () => {
  //   if (
  //     acceptConditions?.privacyPolicy &&
  //     acceptConditions?.termsAndConditions &&
  //     acceptConditions?.newsLetter &&
  //     acceptConditions.sms
  //   ) {
  //     setAcceptConditions((prev) => ({
  //       ...prev,
  //       privacyPolicy: false,
  //       termsAndConditions: true,
  //       newsLetter: true,
  //       sms: true,
  //     }));
  //     setFieldValue('newsLetter', false);
  //     setFieldValue('sms', false);
  //     return;
  //   }
  //   setAcceptConditions((prev) => ({
  //     ...prev,
  //     privacyPolicy: true,
  //     // termsAndConditions: true,
  //     // newsLetter: isRequired(regFields?.newsLetter),
  //     // sms: isRequired(regFields?.sms),
  //   }));
  //   // setFieldValue('newsLetter', true);
  //   // setFieldValue('sms', true);
  // };

  // const isAllAccepted =
  //   acceptConditions?.privacyPolicy &&
  //   acceptConditions?.termsAndConditions &&
  //   (acceptConditions?.newsLetter || regFields?.newsLetter === 0) &&
  //   (acceptConditions.sms || regFields?.sms === 0);
  return (
    <div>
      {regFields && (
        <>
          <div className="row signup-form-detail" style={{ color: 'white' }}>
            {regFields?.username !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="username"
                  type="text"
                  id="userName"
                  placeholder={t('userNamePlaceholder')}
                  className="form-control shadow-none"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={50}
                  haslabel="yes"
                  required={isRequired(regFields.username)}
                  labeltext={t('profileUserName')}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="username"
                    key="username"
                    className="error-message"
                  />
                </div>
              </div>
            )}
            {regFields?.email !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="email"
                  type="text"
                  placeholder={t('emailPlaceholder')}
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  className="form-control shadow-none"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={50}
                  haslabel="yes"
                  required={isRequired(regFields.email)}
                  labeltext={t('profileEmail')}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="email"
                    key="email"
                    className="error-message"
                  />
                </div>
              </div>
            )}


            {regFields?.password !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="password"
                  id="exampleInputPassword1"
                  type="password"
                  placeholder={t('passwordPlaceholder')}
                  className="form-control shadow-none"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={50}
                  haslabel="yes"
                  required={isRequired(regFields.password)}
                  labeltext={t('profilePassword')}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <ErrorMessage
                    component="div"
                    name="password"
                    key="password"
                    className="error-message"
                  />
                </div>
              </div>
            )}
            {regFields?.confirmPassword !== 0 && (
              <div className="form-group col-lg-6 col-sm-12">
                <InputField
                  name="confirmPassword"
                  type="password"
                  id="exampleInputPassword2"
                  value={values.confirmPassword}
                  placeholder={t('confirmPasswordPlaceholder')}
                  className="form-control shadow-none"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={50}
                  haslabel="yes"
                  required={isRequired(regFields.confirmPassword)}
                  labeltext={`${t('signupConfirm')} ${t('signupPassword')}`}
                />
                <div
                  style={{
                    minHeight: '14px',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      minHeight: '14px',
                      position: 'relative',
                    }}
                  >
                    <ErrorMessage
                      component="div"
                      name="confirmPassword"
                      key="confirmPassword"
                      className="error-message"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
          <div className="terms-n-condition" style={{ color: 'white' }}>
            {/* <div className="d-flex align-items-center">
              <Radio
                onClick={acceptAllAction}
                checked={isAllAccepted}
                className="radioButton"
              />
              <p onClick={acceptAllAction}>{t('acceptAll')}</p>
            </div> */}

            <div className="d-flex align-items-center">
              <Radio
                checked={values.privacyPolicy}
                onClick={() => {
                  setFieldValue('privacyPolicy', !values.privacyPolicy)
                }}
                className="radioButton"
              />
              <p id="privacy-and-policy" >
                I accept the <a
                  style={{ color: '#0d6efd' }}
                  className='text-decoration-underline'
                  onClick={() => {
                    window.open("/cms/terms-condition", "_blank");
                  }}
                >Terms & Conditions</a> and Privacy Policy
              </p>
              <span className="text-danger h4">*</span>
            </div>
            <div
              style={{
                minHeight: '14px',
                position: 'relative',
              }}
            >
              <ErrorMessage
                component="div"
                name="privacyPolicy"
                key="referralCode"
                className="error-message mb-3"
              />
            </div>
          </div>
          {regFields?.referralCode !== 0 && (
            <div className="form-group col-lg-6 col-sm-12">
              <InputField
                name="referralCode"
                type="text"
                id="referralCode"
                placeholder={t('referralCodePlaceholder')}
                className="form-control shadow-none"
                value={values.referralCode}
                onChange={handleChange}
                onBlur={handleBlur}
                maxLength={50}
                haslabel="yes"
                labeltext={t('profileReferralCode')}
              />
              <div
                style={{
                  minHeight: '14px',
                  position: 'relative',
                }}
              >
                <ErrorMessage
                  component="div"
                  name="referralCode"
                  key="referralCode"
                  className="error-message"
                />
              </div>
            </div>
          )}
        </>
      )}
      <div className="auth-btn-wrap w-100 d-flex justify-content-center align-items-center">
        <Button
          className="btn btn-primary text-uppercase w-50"
          type="submit"
          onClick={() => {
            if (/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(values.email) &&
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]{8,}$/.test(values.password) &&
              /^[A-Za-z][^\s]*$/.test(values.username) && values.confirmPassword === values.password && !(errors?.referralCode && touched?.referralCode)) {
              handleSubmit(values)
            }
          }}
          buttonlabel={
            isCheckLoading ? (
              <CircularProgress size="1rem" style={{ color: '#000' }} />
            ) : (
              <span>Next</span>
            )
          }
        />
      </div>
    </div>
  );
};
AuthStep.defaultProps = {};
AuthStep.propTypes = {
  values: PropTypes.shape({
    email: PropTypes.string,
    password: PropTypes.string,
    // confirmPassword: PropTypes.string,
    referralCode: PropTypes.string,
    username: PropTypes.string,
  }).isRequired,
  handleBlur: PropTypes.func.isRequired,
  handleChange: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  // setFieldValue: PropTypes.func.isRequired,
  // setAcceptConditions: PropTypes.func.isRequired,
  acceptConditions: PropTypes.shape({
    privacyPolicy: PropTypes.bool,
    termsAndConditions: PropTypes.bool,
    newsLetter: PropTypes.bool,
    sms: PropTypes.bool,
  }).isRequired,
  isRequired: PropTypes.func.isRequired,
  isCheckLoading: PropTypes.bool.isRequired,
};
export default AuthStep;
