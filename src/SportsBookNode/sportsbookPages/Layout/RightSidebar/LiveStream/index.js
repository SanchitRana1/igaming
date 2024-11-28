import React, { useEffect, useState } from "react";

import { isMobile } from "react-device-detect";
import { Rnd } from "react-rnd";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import { Button, Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import useStyles from "../RightSidebar.style";
import { getTeamName } from "../../../../utils/common/functions";
import { BRANDNAME } from "../../../../../utils/constant";

const LiveStream = ({ style, enableResizing = true }) => {
  const classes = useStyles();
  const [cordX, setcordX] = useState(0);
  const [cordY, setcordY] = useState(0);
  const [heightX, setHeightX] = useState(240);
  const [heightY, setHeightY] = useState("100%");
  const [showResize, setShowResize] = useState(false);
  const { language } = useSelector((state) => state.sportbook.languages);
  const { t } = useTranslation();
  const { streamData } = useSelector((state) => state.sportbook.stream);

  useEffect(() => {
    if (!isMobile && window.innerHeight < "600") {
      setHeightY("80%");
    }
    if (!isMobile && window.innerHeight > "600") {
      setHeightY("100%");
    }
    if (!isMobile && streamData) {
      setHeightY("100%");
    }
  }, [window.innerHeight, streamData]);

  const resetState = () => {
    setcordX(0);
    setcordY(0);
    setHeightX(240);
    setHeightY("100%");

    if (streamData) {
      setHeightY(!isMobile && window.innerHeight < "600" && "100%");
    } else {
      setHeightY(!isMobile && window.innerHeight < "600" ? "80%" : "100%");
    }
    setShowResize(false);
  };
  return (
    // eslint-disable-next-line react/jsx-filename-extension
    <Grid className={enableResizing && classes.liveStreamContainer}>
      <Rnd
        enableResizing
        className={`${classes.liveStreamWrap  } ${  style}`}
        position={{ x: cordX, y: cordY }}
        size={{ width: heightY, height: heightX }}
        resizeGrid={[1, 1]}
        lockAspectRatio
        dragGrid={[1, 1]}
        onDragStop={(e, d) => {
          setcordX(d.x);
          setcordY(d.y);
          setShowResize(true);
        }}
        onResize={(e, direction, ref, delta, position) => {
          setHeightX(ref.offsetHeight);
          setHeightY(ref.offsetWidth);
          setShowResize(true);
        }}
      >
        {/* <Grid className={classes.sidebarAccordianHeading}>
          <img src="/images/sportsbook/yellow-video-icon.svg" alt="Events" />
          <Typography>
            {streamData?.teams?.length &&
            streamData?.video_url &&
            streamData?.teams?.[0]?.team?.teamName
              ? getTeamName(streamData?.teams, "home", language) +
                " vs " +
                getTeamName(streamData?.teams, "away", language)
              : BRANDNAME+t("SB_HOME.LIVE_STREAM")}
          </Typography>

          {showResize && (
            <Button
              type="button"
              style={{ float: "right" }}
              onClick={() => resetState()}
            >
              <SettingsBackupRestoreIcon style={{ color: "white" }} />
            </Button>
          )}
        </Grid> */}
        {/* <Grid
          className={`${
            !isMobile && window.innerHeight > "600"
              ? `${classes.advertismentCard} ${classes.liveAdvertisementCard}`
              : classes.advertismentCard
          }`}
        >
          {streamData?.video_url ? (
            <iframe
              src={streamData?.video_url}
              title="Live Stream"
              width="100%"
              height="100%"
              allow="autoplay; encrypted-media"
              style={{ border: "none" }}
              allowFullScreen
            />
          ) : language === "en" ? (
            <img
              src="/images/sportsbook/steamtvEnglish.webp"
              alt="Advertisment"
            />
          ) : language === "es" ? (
            <img
              src="/images/sportsbook/steamtvSpanish.webp"
              alt="Advertisment"
            />
          ) : language === "pt" ? (
            <img
              src="/images/sportsbook/steamtvEnglish.webp"
              alt="Advertisment"
            />
          ) : (
            <img
              src="/images/sportsbook/steamtvEnglish.webp"
              alt="Advertisment"
            />
          )}
        </Grid> */}
      </Rnd>
    </Grid>
  );
};

export default React.memo(LiveStream);
