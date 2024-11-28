import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  liveStreamContainer: {
    [theme.breakpoints.down("md")]: {
      display: "none"
    },
    position: "relative",
    zIndex: "999"
  },
  btnSecondary: {
    background: theme?.palette?.secondaryBG?.main,
    borderRadius: "5px",
    padding: "0.5rem 0.9375rem",
    color:theme?.palette?.secondaryText?.[200],
    fontWeight: "700",
    "&:hover": {
      background: theme?.palette?.primaryBG?.[400],
      color: theme?.palette?.primaryText?.[100]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  sportsRightbar: {
    width: "20rem",
    position: "fixed",
    right: "1rem",
    bottom: "0",
    zIndex: "10",
    height: "auto",

    "& .MuiAccordionSummary-root": {
      background: theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      [theme.breakpoints.down("md")]: {
        display: "none"
      },
      "& .MuiTypography-body1": {
        fontSize: "0.675rem"
      },
      "& .MuiSvgIcon-root": {
        transform: "rotate(90deg)",
        color:theme?.palette?.secondaryText?.[100]
      }
    },
    [theme.breakpoints.down("md")]: {
      // position: "fixed",
      // left: "0",
      // bottom: "-52px",
      height: "114px",
      // top: "auto",
      // width: "100%",
      // cursor: "pointer",
      // zIndex: "2",
      // overflowY: "unset"
    },
    [theme.breakpoints.down("sm")]: {
      position: "fixed",
      left: "0",
      right:"0",
      bottom: "102px",
      height: "40px",
      top: "auto",
      width: "100%",
      cursor: "pointer",
      zIndex: "2",
      overflowY: "unset",
      justifyContent:"center",
      display:"flex"
    }
  },
  sportsRightbarActive: {
    width: "18rem",
    "& .MuiAccordionSummary-root": {
      background: theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      [theme.breakpoints.down("md")]: {
        display: "none"
      },
      "& .MuiTypography-body1": {
        fontSize: "0.675rem"
      },
      "& .MuiSvgIcon-root": {
        transform: "rotate(90deg)",
        color:theme?.palette?.secondaryText?.[100],
      }
    },
    [theme.breakpoints.down("md")]: {
      position: "fixed",
      // left: "0",
      left:"25%",
      bottom: "0",
      width: "100%",
      zIndex: "2",
      cursor: "pointer",
      // height: "calc(100dvh - 60px)",
      height:"auto",
      // background: theme?.palette?.primaryBG?.[400],
      justifyContent:"center",
      display:"flex"
      },
      [theme.breakpoints.down("sm")]: {
           justifyContent:"center",
           left:"0",
           display:"flex",
           background:"none",
           height: "calc(100dvh - 41px)",
      }
  },
  sidebarAccordianHeading: {
    display: "flex",
    alignItems: "center",

    padding: "0.313rem 0 0 1.25rem",
    backgroundColor: theme?.palette?.primaryBG?.[400],
    "& .MuiTypography-body1": {
      fontSize: "1rem",
      fontWeight: "700",
      marginLeft: "0.313rem",
      textOverflow: "ellipsis",
      width: "100%",
      overflowX: "hidden",
      whiteSpace: "nowrap"
    },
    "& img": {
      width: "26px"
    },
    [theme.breakpoints.down("md")]: {
      display: "none"
    }
  },
  advertismentCard: {
    background: theme?.palette?.primaryBG?.[400],
    [theme.breakpoints.down("sm")]: {
      height: "300px"
    },
    padding: "0 0.625rem",
    // maxHeight: "232px",
    "& img": {
      width: "100%",
      height: "100%"
    }
  },

  circulerLoader: {
    margin: "auto",
    color: theme?.palette?.primary2?.color
  },
  streamLoaderWrap: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "214px"
  },
  liveAdvertisementCard: {
    height: "100% !important",
    minHeight: "100% !important"
  }
}));
