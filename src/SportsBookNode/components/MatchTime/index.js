import React from "react";

import { Grid } from "@mui/material";
import { useSelector } from "react-redux";

import { getName } from "../../utils/common/functions";

const MatchTime = ({ matchCurrentTime = "", status = "", TYPE = "" }) => {
  const { language } = useSelector((state) => state.sportbook.languages);
  const matchStatus = getName(status, language) || "";

  return (
    <Grid display="flex" columnGap="0.5rem">
      {matchCurrentTime && <Grid>{`${matchCurrentTime  }'`}</Grid>}
      {matchStatus && <Grid>{matchStatus}</Grid>}
    </Grid>
  );
};

export default MatchTime;
