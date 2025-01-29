import React from 'react';
import { Box, Typography } from '@mui/material';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTranslation } from 'react-i18next';
import config from '../../../../config/app.config';

const Captcha = ({ error, setCaptcha }) => {
  const { t } = useTranslation();
  const sitekey = config?.CAPTCHA_KEY;
  return (
    <Box>
      <ReCAPTCHA onChange={(e) => setCaptcha(e)} theme="dark" sitekey={sitekey} />
      {error?.captchaError && (
        <Typography sx={{ color: 'red', fontSize: '0.75rem' }}>{t('isRequired', { name: t('captch') })}</Typography>
      )}
    </Box>
  );
};

export default Captcha;
