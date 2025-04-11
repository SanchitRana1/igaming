import React from 'react';
import { useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const CashoutBtn = ({ betslipId = 0, handleCashout, t }) => {
  const getCashoutLoading = useSelector((state) => state.sportsbook.myBets.getCashoutLoading);

  return (
    <CustomButton disabled={!!getCashoutLoading} className="cashout-btn" onClick={() => handleCashout(betslipId)}>
      {`${getCashoutLoading}` === `${betslipId}` ? <CircularProgress /> : t('COMMON.CASHOUT')}
    </CustomButton>
    // <Typography variant="button" >
    //   {`${ getCashoutLoading }` === `${ betslipId }` ? <CircularProgress /> : t('COMMON.CASHOUT')}
    // </Typography>
  );
};

export default CashoutBtn;
