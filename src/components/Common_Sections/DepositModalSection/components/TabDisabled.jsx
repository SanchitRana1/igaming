import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { CryptoTabContentWrapper } from './style';

const TabDisabled = () => {
  const { t } = useTranslation();
  return (
    <CryptoTabContentWrapper className="crypto-tab-content-wrapper">
      <Box display="flex" alignItems="center" justifyContent="center">
        <Typography sx={{ fontWeight: 600 }}>{t('TabDisabled')}</Typography>
      </Box>
    </CryptoTabContentWrapper>
  );
};

export default TabDisabled;
