import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import ClaimedBonusesTooltipWrapper from './style';

const ClaimedBonusesTooltip = () => {
  const { t } = useTranslation();

  return (
    <ClaimedBonusesTooltipWrapper className="claimed-bonuses-tooltip-wrapper">
      <Typography variant="h6" className="title-text">
        {t('bonusesFrom')}:
      </Typography>
      <Box className="list-items">
        <Typography className="list-text">{t('bonusCodes')}</Typography>
        <Typography className="list-text">{t('races')}</Typography>
        <Typography className="list-text">{t('challenges')}</Typography>
        <Typography className="list-text">{t('raffles')}</Typography>
        <Typography className="list-text">{t('dailyCalendarBonus')}</Typography>
        {/* <Typography className="list-text">Keys</Typography> */}
      </Box>
    </ClaimedBonusesTooltipWrapper>
  );
};

export default ClaimedBonusesTooltip;
