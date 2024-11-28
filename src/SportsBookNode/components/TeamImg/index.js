/* eslint-disable react/jsx-no-useless-fragment */
import React, { useMemo } from "react";

import {
  TeamCommonImgServerUrl,
  TeamCommonImgUrl
} from "../../utils/common/constants";
import { useProgressiveImg } from "../../utils/common/functions";

const TeamImg = ({ id, imageRef, imageUrl }) => {
  const ImgUrl = useMemo(() => `${TeamCommonImgServerUrl}/${id}.png`, [id]);
  const [src, blur] = useProgressiveImg(TeamCommonImgUrl, ImgUrl, "high");
  if (imageRef)
    return (
      <img
        ref={imageRef}
        src={imageUrl || src}
        alt="Flag"
        onError={(event) => {
          if (event?.target) {
            event.target.src = TeamCommonImgUrl;
          }
        }}
        loading={blur ? "eager" : "lazy"}
      />
    );
  return (
    // <img
    //   src={imageUrl || src}
    //   alt="Flag"
    //   onError={(event) => {
    //     event.target.src = TeamCommonImgUrl;
    //   }}
    //   loading={blur ? "eager" : "lazy"}
    // />
    <></>
  );
};

export default React.memo(TeamImg);
