import React from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CaretDownIcon } from '../../../assets/icons';
import { DATE_FILTER, MY_BETS_TRANSACTION_LIMIT } from '../../../../constants';
import { getMyBetsStart } from '../../../../redux-saga/sportsbook/myBets/myBets.redux';

const BetsTimeFilter = () => {
  const [ anchorEl, setAnchorEl ] = React.useState(null);
  const loading = useSelector((state) => state.sportsbook.myBets.loading);
  const dispatch = useDispatch();
  const dateFilter = useSelector((state) => state.sportsbook.myBets.dateFilter);
  const { t } = useTranslation();
  const open = Boolean(anchorEl);

  const handleDateFilter = (filter = '') => {
    if (filter) {
      dispatch(getMyBetsStart({ page: 1, limit: MY_BETS_TRANSACTION_LIMIT, dateFilter: filter }));
    }
    setAnchorEl(null);
  };

  const handleMenuBtn = (e) => {
    setAnchorEl(e.currentTarget);
  };

  return (
    <>
      <Button
        disabled={loading}
        endIcon={<CaretDownIcon />}
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleMenuBtn}
        className="odds-format-btn"
      >
        {t(DATE_FILTER[ dateFilter ]?.name) || ''}
      </Button>
      <Menu
        disabled={loading}
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleDateFilter('')}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{ maxWidth: '4.125rem' }}
      >
        <MenuItem id="ALL" defaultValue="ALL" onClick={() => handleDateFilter('ALL')}>
          {t('SBhome.ALL')}
        </MenuItem>
        <MenuItem id="TODAY" defaultValue="TODAY" onClick={() => handleDateFilter('TODAY')}>
          {t('SBhome.TODAY')}
        </MenuItem>
        <MenuItem id="FOR_WEEK" defaultValue="FOR_WEEK" onClick={() => handleDateFilter('FOR_WEEK')}>
          {t('SBhome.FOR_WEEK')}
        </MenuItem>
        <MenuItem id="FOR_MONTH" defaultValue="FOR_MONTH" onClick={() => handleDateFilter('FOR_MONTH')}>
          {t('SBhome.FOR_MONTH')}
        </MenuItem>
      </Menu>
    </>
  );
};

export default BetsTimeFilter;
