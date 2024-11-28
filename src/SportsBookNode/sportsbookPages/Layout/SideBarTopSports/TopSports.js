/* eslint-disable no-nested-ternary */
import React, { useState } from "react";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Grid,
  Skeleton,
  Tooltip,
  Typography
  , Divider
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
// import { useLocation } from "react-router-dom";

import { compareInString, getName } from "../../../utils/common/functions";
import useStyles from "../Layouts.styles";
// import { getTopLeaguesStart } from "../../../../redux-saga/redux/filters/index";
import {
  DefaultImage,
  activeDefaultImage
} from "../../../utils/common/constants";
import ImageRef from "../../../ImageRef/index";
import Leagues from "../TopLeagues/Leagues";

const TopSports = ({selectState, setSelectedState}) => {
  const skeltonArr = Array.from({ length: 10 });
  // const location = useLocation();
  const classes = useStyles();
  // const dispatch = useDispatch();
  const { t } = useTranslation();
  // const searchParams = new URLSearchParams(location.search);
  // const leagueId = searchParams.get("leagueId");
  const { topSports, loading, topSportsData, topSportsLoading } = useSelector(
    (state) => state?.sportbook?.filters
  );
  const { language } = useSelector((state) => state.sportbook.languages);
  const [expanded, setExpanded] = useState(false);
  const getLeaguesOfSport =
    ({ sportId, isCustom }) =>
      () => {
        if (sportId && expanded !== (sportId + isCustom)) {
          setExpanded(sportId + isCustom);
          setSelectedState('topSports')
          // dispatch(
          //   getTopLeaguesStart({
          //     sportId,
          //     isCustom
          //   })
          // );
        } else {
          setExpanded(false);
        }
      };

  return (
    <Grid className={classes.sportsSidebarCard}>
      <Grid className={classes.sportContainer}>
        {topSportsLoading ? (
          <Grid className={classes.circulerLoader} textAlign="center">
            {skeltonArr.map((data, i) => (
              <Skeleton key={i} variant="rounded" />
            ))}
          </Grid>
        ) :
          <>
            <Typography variant="h4"
              style={{ margin: "0.625rem", paddingLeft: "10px", }}
            >
              Top Sports
            </Typography>
            <Divider style={{ color: '#fff' }} />
            {topSportsData?.length ? (
              topSportsData.map((topSportDetails, key) => (
                <Accordion
                  key={key}
                  onChange={getLeaguesOfSport(topSportDetails)}
                  className={classes.Accordionsport}
                  expanded={
                    (expanded ===
                    topSportDetails?.sportId + topSportDetails?.isCustom ) && selectState === 'topSports'
                  }
                >
                  <AccordionSummary
                    expandIcon={<ArrowDropDownIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    {compareInString(expanded, (topSportDetails?.sportId + topSportDetails?.isCustom)) && selectState === 'topSports' ? (
                      <ImageRef
                        className={classes.sportImages}
                        image={topSportDetails.activeImageUrl}
                        DefaultImageProp={activeDefaultImage}
                      />
                    ) : (
                      <ImageRef
                        className={classes.sportImages}
                        image={topSportDetails?.imageUrl}
                        DefaultImageProp={DefaultImage}
                      />
                    )}

                    <Tooltip
                      arrow
                      classes={{
                        tooltip: classes.toolTipWrap,
                        arrow: classes.toolTipArrow
                      }}
                      title={getName(topSportDetails?.sportName, language)}
                      placement="top"
                    >
                      <Typography
                        className={
                          compareInString(expanded, (topSportDetails?.sportId + topSportDetails?.isCustom)) && selectState === 'topSports' 
                            ? classes.slectedSidebarCard
                            : null
                        }
                      >
                        {getName(topSportDetails?.sportName, language)}
                      </Typography>
                    </Tooltip>
                  </AccordionSummary>
                  <AccordionDetails className={classes?.accordianSummary}>
                    <Leagues
                      sportId={topSportDetails?.sportId}
                      tournaments={topSportDetails?.tournaments?.slice(0, 5)}
                    />
                  </AccordionDetails>
                </Accordion>
              ))
            ) : (
              <Typography className={classes.sportNotAvailable} textAlign="center">
                {t("SB_HOME.SPORTS_UNAVAILABLE")}
              </Typography>
            )}
          </>}
      </Grid>
    </Grid>
  );
}

export default TopSports
