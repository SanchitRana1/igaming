import React, { useEffect } from "react";

import { useTranslation } from "react-i18next";
import { Button, CircularProgress, Grid, Typography } from "@mui/material";
import { isMobile } from "react-device-detect";
import { useDispatch, useSelector } from "react-redux";

import useStyles from "./Mybets.Style";
import { resetCashout } from "../../../redux-saga/redux/mybets/index";
import BrandLogo from "../../BrandLogo";

export default function CashOutModelContent({
  handleCashout,
  toggleCashoutConf,
  cashoutAmt,
  cashOutData,
  setOpenCashOut
}) {
  const classes = useStyles();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { CashOutLoading } = useSelector((state) => state.sportbook.mybets);
  useEffect(() => {
    if (cashOutData?.payoutValue) {
      if (cashOutData?.cashOut) {
        setOpenCashOut((prevState) => !prevState);
      }
    }
  }, [cashOutData?.payoutValue]);
  useEffect(() => () => {
      dispatch(resetCashout());
    }, [dispatch]);


    
    
    const formattedAmount = new Intl.NumberFormat('en-CA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(cashoutAmt);
  
  

  return (
    <>
      <Grid className={classes.quickModalLogo}>
        <BrandLogo />
      </Grid>
      <Typography style={{ color: "#FFD200" }}>
        {t("MYBETS.CASHOUT CONFIRMATION")}
      </Typography>
      <Typography>{t("MYBETS.ARE YOU SURE YOU WANT TO CASHOUT")}?</Typography>
      <Typography>
        {t("MYBETS.AMOUNT")} -
       CA$ {cashoutAmt ? formattedAmount : 0}
      </Typography>
      <Grid className={classes.quickModalBtn}>
        <Button
          disabled={CashOutLoading}
          className={classes.btnPrimarycashout}
          onClick={() => handleCashout()}
          variant="contained"
        >
          {CashOutLoading ? (
            <CircularProgress
              className={`${isMobile
                  ? classes.cashoutBtnLoader
                  : classes.cashoutconfirmLoader
                }`}
              size="1.5rem"
            />
          ) : (
            t("MYBETS.CONFIRM")
          )}
        </Button>
        <Button
          className={classes.btnPrimarycashout}
          onClick={() => toggleCashoutConf()}
          variant="contained"
        >
          {t("MYBETS.CANCEL")}
        </Button>
      </Grid>
    </>
  );
}
