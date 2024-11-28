import React from "react";

import { Button, Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import useStyles from "./Betslip.styles";
import BrandLogo from "../../../../BrandLogo";

const QuickBetModal = ({ handleButtonClick, placeBet }) => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <>
      <Grid className={classes.quickModalLogo}>
        <BrandLogo />
      </Grid>
      <Typography>{t("SB_RIGHT_SIDEBAR.QUICK_BET_MODAL_MSG")}</Typography>
      <Grid className={classes.quickModalBtn}>
        <Button
          className={classes.btnPrimary}
          onClick={() => handleButtonClick(false)}
          variant="contained"
        >
          {!placeBet
            ? t("SB_RIGHT_SIDEBAR.TURN_OFF_QUICK_BET")
            : t("SB_RIGHT_SIDEBAR.ACCEPT")}
        </Button>
        <Button
          className={classes.btnPrimary}
          onClick={() => handleButtonClick(true)}
          variant="contained"
        >
          {!placeBet
            ? t("SB_RIGHT_SIDEBAR.ACCEPT_ODD")
            : t("SB_RIGHT_SIDEBAR.CANCEL")}
        </Button>
      </Grid>
    </>
  );
};

export default QuickBetModal;
