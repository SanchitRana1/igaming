import React from "react";

import { useNavigate } from "react-router-dom";
import { Link, Typography } from "@mui/material";
import { useSelector } from "react-redux";

import { SPORTBOOK_ROUTES } from "../../../utils/common/routes.js";
import useStyles from "../CountryLeaguesMobile.style.js";
import LocationFlag from "../../LocationFlag/index.js";
import { flagsData } from "../../../utils/common/flags.js";
import { getName } from "../../../utils/common/functions.js";
import { DefaultImage } from "../../../utils/common/constants.js";
import ImageRef from "../../../ImageRef/index.js";

const League = ({
  tournamentId,
  countryId,
  tournamentName,
  Country,
  leagueId,
  sportId,
  imageUrl,
  setTabValue
}) => {
  const classes = useStyles();
  const navigate = useNavigate();
  const { language } = useSelector((state) => state.sportbook.languages);

  return (
    <Link
      onClick={() => {
        setTabValue((prev)=>!prev)
        document.body.style.overflow = "";
        navigate(
          `${SPORTBOOK_ROUTES.HOME +
            sportId 
            }?countryId=${ 
            countryId 
            }&leagueId=${ 
            tournamentId}`
        );
      }}
      key={tournamentId}
      className={`${classes.leagues} ${leagueId === tournamentId ? " active" : ""}`}
    >
      {!imageUrl ? (
        <LocationFlag
          locationId={flagsData[getName(Country?.countryName, "en")]}
        />
      ) : (
        <ImageRef
          className={classes.sportImages}
          image={imageUrl}
          DefaultImageProp={DefaultImage}
        />
      )}
      <Typography maxWidth="90%" textOverflow="ellipsis" noWrap>
        {getName(tournamentName, language)}
      </Typography>
    </Link>
  );
}

export default League;
