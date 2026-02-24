import { Box, Collapse, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

const TotalOdds = () => {
  const { t } = useTranslation();
  const { totalOdds, isCombo } = useSelector((state) => state.sportsbook.betslip);

  return (
    <Collapse in={isCombo} unmountOnExit mountOnEnter>
      <Box className="text-box">
        <Typography component="span" className="text-left">
          {t('odds')}
        </Typography>
        <Typography component="span" className="text-right">
          {Number(totalOdds) || 0}
        </Typography>
      </Box>
    </Collapse>
  );
};

export default TotalOdds;
