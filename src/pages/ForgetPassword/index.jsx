/* eslint-disable no-nested-ternary */
import React, { useEffect, useState } from 'react';
import { Buffer } from 'buffer';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { Form, Formik } from 'formik';
import ErrorMessage from 'components/layout/ErrorMessage';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import InputField from 'components/molecules/Input/InputField';
import { openErrorToaster } from 'helpers/toaster.helpers';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import { forgotPasswordSchema } from './schema';
import { forgotPasswordStart, verifyPasswordTokenStart } from '../../redux-saga/redux/authentication/index';

const ForgetPassword = () => {
  const { t } = useTranslation();
  const [isReset, setResetStatus] = useState(false);
  const { tokenSent } = useSelector((state) => state?.sportbook?.authentication)


  const dispatch = useDispatch();
  // const { uuid, newPasswordKey } = useParams();
  const { [LOADER_HANDLER_TYPES.submit]: apiLoading } = useSelector(
    (state) => state.loader
  );
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('token');
  const id = queryParams.get("id")

  useEffect(() => {
    if (token) {
      setResetStatus(true);
    } else {
      setResetStatus(false);
    }
  }, [token]);
  const handleResetSubmit = async (passwordDetails) => {
    const { newPassword } = passwordDetails;
    const password = Buffer.from(newPassword).toString('base64');

    if (token) {
      dispatch(verifyPasswordTokenStart({ "id": id, "token": token, "password": password }));
    } else {
      openErrorToaster({ message: t('linkExpired') });
    }
  };


  const handleEmailSendSubmit = async (emailDetails) => {
    const { email } = emailDetails;

    dispatch(forgotPasswordStart({ userNameOrEmail: email }))
  };

  return (
    <div className="container-fluid bg-container mt-5 mh-50 d-flex justify-content-center align-items-center">
      <div className="auth-wrap mt-4">
        <div className="auth-card">
          <div className="auth-heading text-white">
            {!tokenSent && (
              <h3>{isReset ? t('setNewPass') : t('sendPasswordResetLink')}</h3>
            )}
          </div>
          <Formik
            enableReinitialize
            validationSchema={forgotPasswordSchema(t, isReset)}
            initialValues={{
              newPassword: '',
              confirmPassword: '',
              email: '',
            }}
            validateOnMount
            validateOnBlur
            validateOnChange
            onSubmit={(formValues) =>
              isReset
                ? handleResetSubmit(formValues)
                : handleEmailSendSubmit(formValues)
            }
          >
            {({ values, handleBlur, handleChange, errors, touched }) => (
              <Form autoComplete="off">
                {isReset ? (
                  <div className="form-group text-white text-left">
                    <div className="form-group col-sm-12">
                      <InputField
                        name="newPassword"
                        id="exampleInputPassword1"
                        type="newPassword"
                        placeholder={t('passwordPlaceholder')}
                        className="form-control shadow-none"
                        value={values.newPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        maxLength={50}
                        haslabel="yes"
                        required
                        labeltext={t('resetPasswordNewPasswordTitle')}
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
                            name="newPassword"
                            key="newPassword"
                            className="error-message"
                          />
                        </div>
                        {errors?.password && touched?.password && (
                          <div className="error-message">
                            <span>{t('passwordTip')}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="form-group col-sm-12">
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
                        required
                        labeltext={t('resetPasswordConfirmPasswordTitle')}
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
                  </div>
                ) : (
                  <div>
                    {tokenSent ? (
                      <>
                        <div className="text-center">
                          <FontAwesomeIcon
                            icon={faCheckCircle}
                            size="3x"
                            color="green"
                          />
                        </div>
                        <div className="container-sm m-2 text-white d-flex justify-content-center">
                          <p className="col-md-6 col-sm-12">
                            {t('signinResetMailSentSuccessContent')}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="form-group text-white">
                        <div className="form-group col-sm-12">
                          <InputField
                            name="email"
                            id="email"
                            type="email"
                            placeholder={t('emailPlaceholder')}
                            className="form-control shadow-none"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            maxLength={50}
                            haslabel="yes"
                            required
                            labeltext={t('email')}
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
                      </div>
                    )}
                  </div>
                )}
                {!tokenSent && (
                  <div className='d-flex justify-content-center'>
                    <button
                      type="submit"
                      className="btn btn-primary w-50 my-3 float-right"
                    >
                      {apiLoading ? (
                        <Loader variant={LOADER_HANDLER_TYPES.submit} />
                      ) : isReset ? (
                        t('resetPasswordResetBtn')
                      ) : (
                        t('send')
                      )}
                    </button>
                  </div>
                )}
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
