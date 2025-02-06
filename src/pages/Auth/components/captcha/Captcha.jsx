import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTranslation } from 'react-i18next';
import config from '../../../../config/app.config';
import CustomErrorComponent from '../../../../components/Common_UI/ErrorComponent/CustomErrorComponent';

const Captcha = ({ error, setCaptcha, resetCaptchaTrigger }) => {
  const { t } = useTranslation();
  const sitekey = config?.CAPTCHA_KEY;
  const captchaRef = useRef(null);
  const resetCaptcha = () => {
    if (captchaRef.current) {
      captchaRef.current.reset();
      setCaptcha(null);
    }
  };
  useEffect(() => {
    if (resetCaptchaTrigger) {
      resetCaptcha();
    }
  }, [resetCaptchaTrigger]);

  return (
    <Box sx={{ width: 'fit-content' }}>
      <ReCAPTCHA ref={captchaRef} onChange={(e) => setCaptcha(e)} theme="dark" sitekey={sitekey} />
      {error?.captchaError && <CustomErrorComponent text={t('isRequired', { name: t('captch') })} />}
      {error?.isCaptchaNotValidated && <CustomErrorComponent text={t('captchaValidationFailedYouNeedVerifyAgain')} />}
    </Box>
  );
};

export default Captcha;
