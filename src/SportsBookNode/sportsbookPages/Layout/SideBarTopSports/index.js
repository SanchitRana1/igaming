import React from "react";

import { Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import useStyles from "../Layouts.styles";
import TopSports from "./TopSports";

// eslint-disable-next-line react/function-component-definition
export default function SideBarTopSports () {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <Grid className={classes.sportsSidebarHeading}>
      <Typography variant="h6" gutterBottom>
        {t("LEFT_SIDEBAR.HEADING")}
      </Typography>
      <Grid className={classes.sportsSidebarCard}>
        <TopSports />
      </Grid>
    </Grid>
  );
}
