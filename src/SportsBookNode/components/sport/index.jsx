import React, { useMemo, useRef } from "react";

import { Button, Tooltip, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { compareInString, getName } from "../../utils/common/functions";
import useStyles from "./sport.style";
import { DefaultImage, activeDefaultImage } from "../../utils/common/constants";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes";

const appendImageUrl = (imageString) => imageString

const Sport = ({
  sport,
  selectedSportId,
  selectedFeedProvider,
  setMenuOpen,
  showTitle,
  lazyLoadImg
}) => {
  const location = useLocation();
  const myElementRef = useRef(null);
  const params = useParams();
  const paramsSportId = params?.sportId;
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const isSearch = searchParams.get("search");
  const searchEnable = isSearch ? parseInt(isSearch) === 1 : false;
  const handleSportClick = (sport) => {
    if (setMenuOpen) setMenuOpen(false);

    if (searchEnable)
      navigate(`${SPORTBOOK_ROUTES.HOME + sport?.sportId}?search=1`);
    else navigate(SPORTBOOK_ROUTES.HOME + sport?.sportId);
  };

  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);

  const isImageActive = compareInString(paramsSportId, sport?.sportId);

  // const imgPath = useMemo(() => {
  //   return isImageActive
  //     ? (sport?.activeImageUrl && processImageURL(sport?.activeImageUrl)) ||
  //     activeDefaultImage
  //     : (sport?.imageUrl && processImageURL(sport?.imageUrl)) || DefaultImage;
  // }, [paramsSportId, sport?.sportId, sport?.activeImageUrl, sport?.imageUrl]);


  const imgPath = useMemo(() => isImageActive
    ? (sport?.activeImageUrl && appendImageUrl(sport?.activeImageUrl)) ||
    activeDefaultImage
    : (sport?.imageUrl && appendImageUrl(sport?.imageUrl)) || DefaultImage, [paramsSportId, sport?.sportId, sport?.activeImageUrl, sport?.imageUrl]);

  return (
    <Tooltip
      title={`${getName(sport?.sportName, language)}`}
      placement="top"
      arrow
      classes={{
        tooltip: classes.toolTipWrap,
        arrow: classes.toolTipArrow
      }}
    >
      <Button
        onClick={() => handleSportClick(sport)}
        key={sport.sportId}
        className={classes.sportbtn}
      >
        <>
          <img
            src={imgPath}
            alt="Sports Icon"
            className={classes.sportImages}
            onError={() => {
              if (myElementRef?.current) {
                myElementRef.current.src = isImageActive
                  ? activeDefaultImage
                  : DefaultImage;
              }
            }}
            ref={myElementRef}
            loading={lazyLoadImg ? "lazy" : "eager"}
          />
          {showTitle && (
            <Typography>{`${getName(sport?.sportName, language)}`}</Typography>
          )}
        </>
      </Button>
    </Tooltip>
  );
}

export default React.memo(Sport);
