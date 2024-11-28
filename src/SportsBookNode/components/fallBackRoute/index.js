import React from "react";

import { Grid } from "@mui/material";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { SPORTBOOK_ROUTES } from "../../utils/common/routes";
import useStyles from "./fallback.style.js";

const FallbackRoute = () => {
  const classes = useStyles();
  const { t } = useTranslation();
  return (
    <Grid className={classes.container}>
      <h1>{t("COMMON.PAGE_NOT_FOUND")}</h1>
      <Link to={SPORTBOOK_ROUTES.HOMEPAGE} className={classes.btnPrimary}>
        {t("COMMON.GO_TO_HOME")}
      </Link>
    </Grid>
  );
}

export default FallbackRoute;
