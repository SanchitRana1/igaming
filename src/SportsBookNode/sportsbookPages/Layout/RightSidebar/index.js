import React, { useState } from "react";

import { Box } from "@mui/material";
// import { isMobile } from "react-device-detect";

import useStyles from "./RightSidebar.style";
import BetSlip from "./BetSlip/index";
// import LiveStream from "./LiveStream";

const RightSidebarNode = () => {
  const [openBetslipMobile, setopenBetslipMobile] = useState(false);
  const classes = useStyles();

  const handleBetslipMobile = () => {
    setopenBetslipMobile((prev)=>!prev);
  };

  return (
    <Box
      id="rightsidebar"
      className={
        openBetslipMobile
          ? classes.sportsRightbarActive
          : classes.sportsRightbar
      }
    >
      {/* {!isMobile ? <LiveStream /> : null} */}
      <BetSlip handleBetslipMobile={handleBetslipMobile} openBetslipMobile={openBetslipMobile} />
    </Box>
  );
}

export default React.memo(RightSidebarNode);
