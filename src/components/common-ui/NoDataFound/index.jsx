import React from 'react';
import { Divider, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import NoDataFoundWrapper from './style';

const NoDataFound = ({ tKey = 'COMMON.NO_DATA_FOUND', msg = '' }) => {
  const { t } = useTranslation();

  return (
    <NoDataFoundWrapper>
      <Divider />
      <Typography>{msg || t(tKey)}</Typography>
      <Divider />
    </NoDataFoundWrapper>
  );
};

export default NoDataFound;
