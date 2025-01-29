import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import config from '../../../../../config/app.config';

const useCaptchaHook = () => {
  const [captcha, setCaptcha] = useState(null);
  const { t } = useTranslation();
  const sitekey = config?.CAPTCHA_KEY;
  const handleCaptchaOnChange = (value) => {
    setCaptcha(value);
    console.log(value);
  };
  return { handleCaptchaOnChange, sitekey, captcha, t };
};

export default useCaptchaHook;
