import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, DialogActions, DialogContent, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  resetTrxAcceptanceState,
  tncAcceptanceStart,
  toggleConfirmationModal,
} from '../../../../../redux-saga/depositBonus/depositBonus.redux';
import CustomDialog from '../../../../common-ui/CustomDialog/CustomDialog';
import { SubmitLoaderWrapper } from '../style';

const DepositBonusTncConfirmationModal = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const {
    showConfirmationModal,
    verificationResult,
    verificationRequest,
    isBonusAcceptanceLoading,
    istncAcceptanceSuccess,
  } = useSelector((state) => state.depositBonus);

  const toggleModal = () => {
    dispatch(toggleConfirmationModal());
  };

  useEffect(() => {
    if (istncAcceptanceSuccess) {
      dispatch(resetTrxAcceptanceState());
    }
  }, [ dispatch, istncAcceptanceSuccess ]);

  const onConfirm = () => {
    const data = {
      ...verificationRequest,
      userBonusId: verificationResult?.userBonusId,
    };
    dispatch(tncAcceptanceStart(data));
  };

  return (
    <CustomDialog
      dialogOpen={showConfirmationModal}
      handleDialogClose={(event, reason) => {
        if (reason === 'backdropClick') {
          return;
        }
        toggleModal();
      }}
      aria-labelledby="customized-dialog-title"
    >
      <DialogContent>
        <Typography>{verificationResult?.messages}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onConfirm} color="primary" disabled={isBonusAcceptanceLoading} autoFocus>
          {!isBonusAcceptanceLoading ? t('TRANSACTION.YES') : <SubmitLoaderWrapper />}
        </Button>
        <Button onClick={toggleModal} color="primary" disabled={isBonusAcceptanceLoading}>
          {t('TRANSACTION.CANCEL')}
        </Button>
      </DialogActions>
    </CustomDialog>
  );
};

export default DepositBonusTncConfirmationModal;
