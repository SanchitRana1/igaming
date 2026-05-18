import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import config from '@config/app.config';
import CustomErrorComponent from '@component/Common_UI/ErrorComponent/CustomErrorComponent';

const Captcha = ({ error, setCaptcha, resetCaptchaTrigger }) => {
  const { t } = useTranslation();
  const captchaRef = useRef(null);
  const widgetIdRef = useRef(null);

  const sitekey = config?.CAPTCHA_KEY;

  const resetCaptcha = () => {
    if (window.turnstile && widgetIdRef.current !== null) {
      window.turnstile.reset(widgetIdRef.current);
      setCaptcha(null);
    }
  };

  useEffect(() => {
    if (resetCaptchaTrigger) {
      resetCaptcha();
    }
  }, [resetCaptchaTrigger]);

  useEffect(() => {
    if (window.turnstile && captchaRef.current) {
      widgetIdRef.current = window.turnstile.render(captchaRef.current, {
        sitekey,
        theme: 'dark',
        callback: (token) => {
          setCaptcha(token);
        },
        'error-callback': () => {
          setCaptcha(null);
        },
      });
    }
  }, [sitekey]);

  return (
    <Box sx={{ width: 'fit-content' }}>
      <div ref={captchaRef} />

      {error?.captchaError && <CustomErrorComponent text={t('isRequired', { name: t('captcha') })} />}
      {error?.isCaptchaNotValidated && <CustomErrorComponent text={t('captchaValidationFailedYouNeedVerifyAgain')} />}
    </Box>
  );
};

export default Captcha;
