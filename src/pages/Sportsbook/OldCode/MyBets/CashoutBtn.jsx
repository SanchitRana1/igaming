import React from 'react';
import { useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import { CustomSecondaryButton } from '../../../components/common-ui/CustomButtons/CustomButton';

const CashoutBtn = ({ betslipId = 0, handleCashout, t }) => {
  const getCashoutLoading = useSelector((state) => state.sportsbook.myBets.getCashoutLoading);

  return (
    <CustomSecondaryButton
      disabled={!!getCashoutLoading}
      className="cashout-btn"
      onClick={() => handleCashout(betslipId)}
    >
      {`${ getCashoutLoading }` === `${ betslipId }` ? <CircularProgress /> : t('COMMON.CASHOUT')}
    </CustomSecondaryButton>
    // <Typography variant="button" >
    //   {`${ getCashoutLoading }` === `${ betslipId }` ? <CircularProgress /> : t('COMMON.CASHOUT')}
    // </Typography>
  );
};

export default CashoutBtn;
