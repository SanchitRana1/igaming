import React from "react";
import { Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getName } from "../../../utils/common/functions";
import useStyles from "../Layouts.styles";
import Leagues from "./Leagues";

const TopLeagues = () => {
  const { t } = useTranslation();
  const classes = useStyles();

  const selectedSportName = useSelector(
    (state) => state.sportbook.filters.selectedSportName
  );
  const { language } = useSelector((state) => state.sportbook.languages);
  return (
    <Grid className={classes.sportsSidebarHeading}>
      <Typography variant="h6" gutterBottom>
        {t("LEFT_SIDEBAR.HEADING")}
      </Typography>
      <Typography variant="span" gutterBottom>
        {getName(selectedSportName, language)}
      </Typography>
      <Leagues />
    </Grid>
  );
}

export default TopLeagues
