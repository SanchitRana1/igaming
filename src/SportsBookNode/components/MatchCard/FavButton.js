import React, { useEffect, useState } from "react";

import { Box, CircularProgress, Grid } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

import { addOrRemoveFavouriteStart } from "../../../redux-saga/redux/favourites/index";
import { compareInString } from "../../utils/common/functions";
import useStyles from "./FavButton.style.js";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes.js";

const FavButton = ({ match }) => {
  const { t } = useTranslation();
  const classes = useStyles();
  const location = useLocation();
  const isFavouritePage =
    location.pathname === SPORTBOOK_ROUTES.FAVOURITES;
  const dispatch = useDispatch();
  const [favBtnActive, setFavBtnActive] = useState(!!match?.FavoriteMatch);
  const updatedMatchId = useSelector(
    (state) => state.sportbook.favourites.updatedMatchId
  );
  const matchIds = useSelector((state) => state.sportbook.favourites.matchIds);
  const currentPage = useSelector(
    match?.isLive
      ? (state) => state.sportbook.matches.livematches?.currentPage
      : (state) => state.sportbook.matches.prelivematches?.currentPage
  );
	const { isLoggedIn} = useSelector((state) => state?.sportbook?.authentication)


  useEffect(() => {
    if (
      compareInString(match?.matchId, updatedMatchId?.matchId) &&
      !isFavouritePage
    ) {
      setFavBtnActive(updatedMatchId?.isFavorite);
    }
  }, [match?.matchId, updatedMatchId]);
  return (
    <Box
          onClick={(e) => {
            e.stopPropagation();
            if (!isLoggedIn) {
              toast.error(t("SUBHEADER.PLEASE_LOGIN_TO_CONTINUE"));
              return;
            }

            dispatch(
              addOrRemoveFavouriteStart({
                matchId: match?.matchId,
                isFavouritePage,
                page: currentPage,
                sportId: match?.sportId,
                isLive: match?.isLive,
                feedProvider: match?.feedProvider
              })
            );
          }}
          disabled={!isLoggedIn}
        >
          {matchIds.includes(`${match?.matchId}`) ? (
            <Grid className={classes.circulerLoader}>
              <CircularProgress size={22} />
            </Grid>
          ) : favBtnActive ? (
            <img src="/images/sportsbook/sm-heart-active.svg" alt="Favourite" />
          ) : (
            <img src="/images/sportsbook/sm-heart.svg" alt="Favourite" />
          )}
        </Box>
  );
};

export default FavButton;
