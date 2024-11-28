import React, { useMemo, useRef } from "react";

import useStyles from "../components/SportsSelect/sportsSelect.style";
import { DefaultImage } from "../utils/common/constants";
// import { processImageURL } from "../utils/common/functions";

const ImageRef = ({ image, DefaultImageProp, className }) => {
  const classes = useStyles();
  const sportsImageRef = useRef(null);
  // const memoUrl = useMemo(() => processImageURL(image), [image]);
  const memoUrl = useMemo(() => image, [image]);
  return (
    <img
      src={memoUrl || (DefaultImageProp || DefaultImage)}
      onError={() => {
        if (sportsImageRef?.current) {
          sportsImageRef.current.src = DefaultImageProp || DefaultImage;
        }
      }}
      ref={sportsImageRef}
      className={className || classes.leagueIcon}
      alt="League Icon"
    />
  );
};

export default ImageRef;
