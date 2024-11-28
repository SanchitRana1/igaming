/* eslint-disable no-nested-ternary */
import React from "react";

import {
  Grid,
  List,
  ListItem,
  Typography,
  Tooltip,
  Skeleton
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import useStyles from "../Layouts.styles";
import LocationFlag from "../../../components/LocationFlag/index";
import { compareInString, getName } from "../../../utils/common/functions";
import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";
import ImageRef from "../../../ImageRef/index";
import {
  DefaultImage,
  activeDefaultImage
} from "../../../utils/common/constants";

const { flagsData } = await import("../../../utils/common/flags");

const Leagues = ({ sportId, tournaments }) => {
  const skeltonArr = Array.from({ length: 5 });
  const { search } = useLocation()
  const params = new URLSearchParams(search);
  const selectedLeagueId = params.get('leagueId');
  const navigate = useNavigate();
  const classes = useStyles();
  const { t } = useTranslation();
  const { topleagues, topLeaguesLoading } = useSelector(
    (state) => state.sportbook.filters
  );

  const { language } = useSelector((state) => state.sportbook.languages);

  const handleTopLeague = (leagueData) => {
    navigate(
      `${SPORTBOOK_ROUTES.HOME +
      sportId
      }?leagueId=${leagueData?.tournamentId}`
    );
  };

  return (
    <Grid className={classes.sportsSidebarCard}>
      <List>
        {
          // topLeaguesLoading ? (
          //   <Grid className={classes.circulerLoader} textAlign="center">
          //     {skeltonArr.map((data, i) => (
          //       <Skeleton key={i} variant="rounded" />
          //     ))}
          //   </Grid>
          // ) :
          tournaments?.length ? (
            tournaments?.map((league) =>
            (
              <ListItem
                key={league?.tournamentId}
                onClick={() => handleTopLeague(league)}
              >
                {!league?.imageUrl ? (
                  <LocationFlag
                    locationId={
                      flagsData[getName(league?.Country?.countryName, "en")]
                    }
                  />
                ) : compareInString(league?.tournamentId, sportId) ? (
                  <ImageRef
                    className={classes.sportImages}
                    image={league?.activeImageUrl}
                    DefaultImageProp={activeDefaultImage}
                  />
                ) : (
                  <ImageRef
                    className={classes.sportImages}
                    image={league?.imageUrl}
                    DefaultImageProp={DefaultImage}
                  />
                )}

                <Tooltip
                  arrow
                  classes={{
                    tooltip: classes.toolTipWrap,
                    arrow: classes.toolTipArrow
                  }}
                  title={getName(league?.tournamentName, language)}
                  placement="top"
                >
                  <Grid sx={{ overflow: "hidden" }}>
                    <Typography
                      className={`${compareInString(selectedLeagueId, league?.tournamentId)
                        ? classes.slectedSidebarCard
                        : null
                        } ${getName(league?.tournamentName, language).length >= 15
                          ? "marque"
                          : null
                        }`}
                    >
                      {getName(league?.tournamentName, language)}
                    </Typography>
                  </Grid>
                </Tooltip>
              </ListItem>
            ))
          ) : (
            <Typography  className={classes.notAvailable} textAlign="center">
              {t("SB_HOME.LEAGUES_UNAVAILABLE")}
            </Typography>
          )
        }
      </List>
    </Grid>
  );
};

export default Leagues;
