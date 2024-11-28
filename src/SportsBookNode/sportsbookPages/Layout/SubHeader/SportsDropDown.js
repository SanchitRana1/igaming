import React from "react";

import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Button, Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { isMobile } from "react-device-detect";
import { useTranslation } from "react-i18next";

import useStyles from "./SbHeader.styles";
import Sport from "../../../components/sport/index";

const SportsDropDown = ({ setMenuOpen }) => {
  const classes = useStyles();
  const { t } = useTranslation();
  const sportsList = useSelector((state) =>
    state.sportbook.filters.sports.slice(isMobile ? 2 : 7)
  );
  const selectedSportId = useSelector(
    (state) => state.sportbook.filters.selectedSportId
  );

  return (
    <Grid className={classes.sportsMegaMenuContent}>

      {sportsList?.length
        ? sportsList?.map((item, i) => (
          <Grid key={i} className={classes.sportbtnWrap}>
            <Sport
              sport={item}
              selectedSportId={selectedSportId}
              key={item?.sportId}
              setMenuOpen={setMenuOpen}
              showTitle
            />
          </Grid>
        ))
        : null}
    </Grid>
  );
};

export default SportsDropDown;
