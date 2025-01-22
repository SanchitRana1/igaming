import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CustomSkewMainButton } from '../../common-ui/CustomButtons/CustomButton';
import CustomDialog from '../../common-ui/CustomDialog/CustomDialog';
import { toggleWithdrawDepositModal } from '../../../redux-saga/UI/UI.redux';
import TransferFunds from './TransferFunds';
import FiatCurrencyModal from './FiatCurrencyModal';
import { resetBonus } from '../../../redux-saga/depositBonus/depositBonus.redux';
import notify from '../../../helpers/notify.helpers';

const Cashier = ({ userData }) => {
  const dispatch = useDispatch();
  const isWithdrawDepositModalOpen = useSelector((state) => state.UI.isWithdrawDepositModalOpen);

  const toggleModal = () => {
    if (userData?.permissions?.includes('payment')) {
      dispatch(toggleWithdrawDepositModal());
      dispatch(resetBonus());
    } else {
      notify('INFO', 'Please contact administrator to enable cashier');
    }
  };

  return (
    <>
      <CustomSkewMainButton onClick={toggleModal}>Cashier</CustomSkewMainButton>
      <CustomDialog
        dialogOpen={isWithdrawDepositModalOpen}
        handleDialogClose={(event, reason) => {
          if (reason === 'backdropClick') {
            return;
          }
          toggleModal();
        }}
        aria-labelledby="customized-dialog-title"
      >
        <TransferFunds />
      </CustomDialog>
      <FiatCurrencyModal />
    </>
  );
};

export default Cashier;
