import React from "react";

import { Button, Grid, Skeleton, TextField, Typography } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import { useTranslation } from "react-i18next";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";

import useStyle from "../SportsBookHome.styles";
import LocationFlag from "../../../components/LocationFlag";
import TeamImg from "../../../components/TeamImg";
import { PREVENT_SYMBOLS } from "../../../../utils/constant";

const StaticSlide = ({ loading }) => {
  const classes = useStyle();
  const { t } = useTranslation();
  const betAmountArr = [10, 100, 1000, 10000];

  const handleBetAmountFieldKeyDown = (e) => {
    if (PREVENT_SYMBOLS.includes(e.key)) {
      e.preventDefault();
    }
  };



  if (loading) return  <Skeleton variant="rectangular" height={740} />




  return (
    <Grid className={classes.liverMatchSlider}>
      <Grid className={classes.livematchDateTime}>
        <Typography>--/--/----</Typography>
      </Grid>
      <Grid className={classes.livematchName}> 
        <LocationFlag locationId={0} />
        <Typography variant="span">------</Typography>
        <ArrowRightIcon />
        <Typography>------</Typography>
      </Grid>
      <Grid container className={classes.livematchCustomCardWrap}>
        <Grid item xs={6}>
          <Grid className={classes.livematchDetailsWrap}>
            <Button disabled disableRipple className={`${classes.btnPrimary} `}>
              <Grid className={classes.livematchDetailsCard}>
               <Grid className={classes.teamImgIcon} >
               <TeamImg  />
                </Grid>
                <Typography>-----</Typography>
                <Typography variant="h6" gutterBottom>
                  <LockIcon className={classes.lockIcon} />
                </Typography>
              </Grid>
            </Button>
          </Grid>
        </Grid>
        <Grid item xs={6}>
          <Grid className={classes.livematchDetailsWrap}>
            <Button disabled disableRipple className={`${classes.btnPrimary} `}>
              <Grid className={classes.livematchDetailsCard}>
                <Grid className={classes.teamImgIcon} >
                  <TeamImg  />
                </Grid>

                <Typography>-----</Typography>
                <Typography variant="h6" gutterBottom>
                  <LockIcon className={classes.lockIcon} />
                </Typography>
              </Grid>
            </Button>
          </Grid>
        </Grid>
      </Grid>
      <Grid className={classes.livematchCtaWrap}>
        <Grid className={classes.livematchInput}>
          <TextField
            onKeyDown={handleBetAmountFieldKeyDown}
            tabIndex="0"
            id="outlined-basic"
            type="number"
            label=""
            variant="outlined"
            value={null}
          />
        </Grid>
        <Grid className={classes.betAmountButton}>
          {Array(4)
            .fill(null)
            .map((_, index) => (
                <Button
                  key={index}
                  variant="contained"
                  className={classes.btnPrimary}
                >
                  {betAmountArr[index]}
                </Button>
              ))}
        </Grid>
      </Grid>
      <Grid className={classes.placeBetBtn}>
        <Button variant="contained" className={classes.btnPrimary}>
          {t("SB_RIGHT_SIDEBAR.PLACEBET")}
        </Button>
      </Grid>
      <Grid className={classes.staticBetCta}>
        <Button variant="container" className={classes.placeBetBtn}>
          {" "}
          {t("SB_RIGHT_SIDEBAR.GO_TO_EVENT")}
        </Button>
      </Grid>
    </Grid>
  );
};

export default StaticSlide;
