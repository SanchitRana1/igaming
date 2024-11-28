import React from "react";

import { DialogContent, Grid } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { isMobile } from "react-device-detect";

import useStyles from "./Mybets.Style";
import Modal from "./HOC/Modal";
import CashOutModelContent from "./CashoutConfirmation";
import { getCashOutStart } from "../../../redux-saga/redux/mybets/index";

export default function CashoutHandler({
  betListData,
  setCashOutConfirmation,
  cashOutConfirmation
}) {
  const classes = useStyles();

  const { cashAmount, cashOutData, feedProvider } = useSelector(
    (state) => state.sportbook.mybets
  );

  const dispatch = useDispatch();

  const handleCashout = () => {
    dispatch(
      getCashOutStart({
        cashOutAmount: cashAmount,
        betslipId: betListData?.betslipId,
        feedProvider
      })
    );
  };

  const toggleCashoutConf = () => {
    setCashOutConfirmation((open) => !open);
  };
  return (
    <Grid className={classes.mybetsMatchContentWrap}>
      <Modal
        isShowing={cashOutConfirmation}
        maxWidth={isMobile ? "85%" : "100%"}
        maxHeight={isMobile ? "90%" : "100%"}
        className={classes.quickModal}
        content={
          <DialogContent>
            <CashOutModelContent
              handleCashout={handleCashout}
              toggleCashoutConf={toggleCashoutConf}
              cashoutAmt={parseFloat(cashAmount)}
              cashOutData={cashOutData}
              setOpenCashOut={setCashOutConfirmation}
            />
          </DialogContent>
        }
        hide={toggleCashoutConf}
      />
    </Grid>
  );
}
