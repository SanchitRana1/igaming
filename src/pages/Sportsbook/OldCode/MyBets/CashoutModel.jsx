import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@mui/material';
import CustomDialog from '../../../components/common-ui/CustomDialog/CustomDialog';
import { cashoutStart, setCashOutData } from '../../../redux-saga/sportsbook/myBets/myBets.redux';
import { CustomMainButton } from '../../../components/common-ui/CustomButtons/CustomButton';
import { CashoutModalWrapper } from './style';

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
    <CustomDialog
      dialogOpen={!!cashoutData}
      handleDialogClose={(event, reason) => {
        if (reason === 'backdropClick') {
          return;
        }
        toggleModal({ closeModel: true });
      }}
      aria-labelledby="customized-dialog-title"
    >
      <CashoutModalWrapper>
        <Typography variant="h6" className="cashout-heading">
          {t('SBhome.CASHOUT_CONFIRMATION')}
        </Typography>
        <Typography variant="p">{t('SBhome.CASHOUT_MSG')}</Typography>
        <Typography
          variant="body1"
          className="cashout-amount"
        >{`${ t('COMMON.AMOUNT') }: ${ cashoutData?.payoutValue || '-' } ${ cashoutData?.currencyCode || '' }`}</Typography>
        <Box>
          <CustomMainButton
            className="cashout-modal-btn"
            disabled={cashoutLoading}
            onClick={() => toggleModal({ cashout: true })}
          >
            {t('COMMON.CASHOUT')}
          </CustomMainButton>
          <CustomMainButton
            className="cashout-modal-btn"
            disabled={cashoutLoading}
            onClick={() => toggleModal({ closeModel: true })}
          >
            {t('COMMON.CANCEL')}
          </CustomMainButton>
        </Box>
      </CashoutModalWrapper>
    </CustomDialog>
  );
};

export default CashoutModel;
