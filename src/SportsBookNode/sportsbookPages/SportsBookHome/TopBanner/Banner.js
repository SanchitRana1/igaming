import React from "react";

import { Link } from "react-router-dom";
import { isMobile } from "react-device-detect";

import { CustomImg , processImageURL } from "../../../utils/common/functions";
import useStyles from "../SportsBookHome.styles.js";

const Banner = ({ item }) => {
  const classes = useStyles();
  return (
    <div key={item?.mobile_image_url}>
      <Link to={item?.redirect_url || ""} className={classes.topBannerWrap}>
        <CustomImg
          origSrc={
            isMobile
              ? processImageURL(item?.mobile_image_url)
              : processImageURL(item?.image_url)
          }
          tempSrc="/images/home/sport-banner-default-mobile.webp"
          fetchPriority="high"
          lazyLoad={false}
        />
      </Link>
    </div>
  );
}

export default React.memo(Banner);
