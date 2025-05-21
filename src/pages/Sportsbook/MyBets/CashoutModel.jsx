import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Button, Dialog, Typography } from '@mui/material';
import { cashoutStart, setCashOutData } from '../../../redux-saga/sportsbook/myBets/myBets.redux';

const CashoutModel = () => {
  const cashoutData = useSelector((state) => state.sportsbook.myBets.cashoutData);
  const cashoutLoading = useSelector((state) => state.sportsbook.myBets.cashoutLoading);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const toggleModal = ({ closeModel = false, cashout = false }) => {
    if (closeModel) {
      dispatch(setCashOutData({ cashoutData: null }));
    }
    if (cashout) {
      dispatch(
        cashoutStart({ betslipId: cashoutData.betslipId, cashOutAmount: cashoutData?.payoutValue, feedProvider: '1' })
      );
    }
  };

  return (
    <Dialog
      dialogOpen={!!cashoutData}
      handleDialogClose={(event, reason) => {
        if (reason === 'backdropClick') {
          return;
        }
        toggleModal({ closeModel: true });
      }}
      aria-labelledby="customized-dialog-title"
    >
      <>
        <Typography variant="h6" className="cashout-heading">
          {t('SBhome.CASHOUT_CONFIRMATION')}
        </Typography>
        <Typography variant="p">{t('SBhome.CASHOUT_MSG')}</Typography>
        <Typography
          variant="body1"
          className="cashout-amount"
        >{`${t('COMMON.AMOUNT')}: ${cashoutData?.payoutValue || '-'} ${cashoutData?.currencyCode || ''}`}</Typography>
        <Box>
          <Button
            className="cashout-modal-btn"
            disabled={cashoutLoading}
            onClick={() => toggleModal({ cashout: true })}
          >
            {t('COMMON.CASHOUT')}
          </Button>
          <Button
            className="cashout-modal-btn"
            disabled={cashoutLoading}
            onClick={() => toggleModal({ closeModel: true })}
          >
            {t('COMMON.CANCEL')}
          </Button>
        </Box>
      </>
    </Dialog>
  );
};

export default CashoutModel;
