import React from "react";

import { Grid, Button } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

import useStyles from "../../ExtraMarkets.styles";

const LockedOutcomes = ({ marketName }) => {
  const classes = useStyles();
  return (
    <Grid className={classes.liveExtraMarketWrap}>
      <Grid className={classes.liveOddsWrap}>
        <span>{marketName || ""}</span>
        <Grid className={classes.liveOddsListing}>
          <Button variant="contained" disabled className={classes.btnPrimary}>
            <LockIcon className={classes.lockIcon} />
          </Button>
          <Button variant="contained" disabled className={classes.btnPrimary}>
            <LockIcon className={classes.lockIcon} />
          </Button>
          <Button variant="contained" disabled className={classes.btnPrimary}>
            <LockIcon className={classes.lockIcon} />
          </Button>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default LockedOutcomes;
