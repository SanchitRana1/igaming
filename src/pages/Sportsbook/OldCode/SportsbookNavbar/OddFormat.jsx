import { Button, Menu, MenuItem, Typography } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CaretDownIcon } from '../../../assets/icons';
import { ODDS_FORMAT } from '../../../constants';
import { setOddFormat } from '../../../redux-saga/UI/UI.redux';
import { setBetslipOddFormat } from '../../../redux-saga/sportsbook/betslip/betslip.redux';

const OddFormat = () => {
  const [ anchorEl, setAnchorEl ] = React.useState(null);
  const open = Boolean(anchorEl);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const oddFormat = useSelector((state) => state.UI.oddFormat);

  const handleOddFormat = (e) => {
    if (e?.target?.id) {
      dispatch(setOddFormat(e.target.id));
      dispatch(setBetslipOddFormat({ oddFormat: e.target.id }));
    }
    setAnchorEl(null);
  };

  const handleMenuBtn = (e) => {
    setAnchorEl(e.currentTarget);
  };

  return (
    <>
      <Typography className="label-text">{t('SBhome.ODDS_FORMAT')}</Typography>
      <Button
        endIcon={<CaretDownIcon />}
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleMenuBtn}
        className="odds-format-btn"
      >
        {oddFormat || ''}
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleOddFormat}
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
        <MenuItem id={ODDS_FORMAT.EU} onClick={handleOddFormat}>
          {ODDS_FORMAT.EU}
        </MenuItem>
        <MenuItem id={ODDS_FORMAT.UK} onClick={handleOddFormat}>
          {ODDS_FORMAT.UK}
        </MenuItem>
        <MenuItem id={ODDS_FORMAT.US} onClick={handleOddFormat}>
          {ODDS_FORMAT.US}
        </MenuItem>
      </Menu>
    </>
  );
};

export default OddFormat;
