import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const EmptyBetSlip = () => {
  const { t } = useTranslation();

  return (
    <Box className="empty-bet-slip-card">
      <Box className="img-box">
        <img src="/assets/images/svg-images/empty-betslip.svg" alt="Icon" />
      </Box>
      <Typography variant="h6" className="text">
        {t('emptyBetSlipText')}
      </Typography>
    </Box>
  );
};

export default EmptyBetSlip;
