import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  sportContainer: {
    // background: theme?.palette?.primaryBG?.[400],
    borderRadius: "10px",
    overflow: "hidden",
    "& .MuiTypography-root":{
      fontWeight:"500",
      color: '#fff ',
      fontSize:"0.875rem",
      fontFamily:"unset !important",
      // paddingLeft:"10px",
     
    },
    "& .MuiSvgIcon-root": {
      color: theme?.palette?.secondaryText?.[100]
    },
    "& .MuiPaper-root": {
      background: '#121418',
      paddingTop:"6px"
    },
    "& .MuiPaper-root::before": {
      height: "0px"
    },
    "& .MuiAccordionSummary-root": {
      minHeight: "47px !important",
      height: "47px !important",
      maxHeight: "47px !important",
      padding: "0 0rem !important",
      background:"#000",
      borderRadius:"8px"
    }
  },
  accordianSummary: {
    width: "100%",
    padding: "0 0.5rem !important",
    "&.flag": {
      height: "22px",
      width: "22px"
    }
  },
  sportsBookWrap: {
    display: "flex",
    width: "100%",
    maxWidth:"100%",
    // maxWidth: "calc(100% - 240px)",
    margin: "0 0 0 auto",
    justifyContent: "space-between",
    padding: "0 1.5rem",
    marginBottom: "1.875rem",
    marginTop: "4rem",
    background:"#080808",
    // overflowY: "scroll",
    // height: "100vh",
    overflowX: "hidden",

    [theme.breakpoints.down("md")]: {
      marginTop: "3.7rem",
      marginBottom: "0",
      flexDirection: "column",

      maxWidth: "100% !important",
      width: "100%",
      
    },
    [theme.breakpoints.down("sm")]: {
      maxWidth: "100% !important",
      width: "100%",
      paddingBottom: "3rem",
      // paddingTop: "2rem"
      padding: "0 9px",
      // overflowY: "scroll !important",
      // height: "100vh !important",
      // overflowX: "hidden !important",
    }
  },
  sportsSidebarWrap: {
    width: "12rem",
    position: "fixed",
    left: "0",
    zIndex: "2",
    padding: "5px 2px",
    height: "calc(100vh - 137px)",
    [theme.breakpoints.down("md")]: {
      display: "none"
    }
  },
  slectedSidebarCard: {
    color: `${theme?.palette?.secondaryText?.[100]} !important`
  },
  sportsSidebarCard: {
    overflow: "auto",
    height: "100%",
    borderRadius: "10px",
    "& img":{
      width:"18px"
    },
    "& .Mui-expanded": {
      margin: "0 0 !important",
      minHeight: "10px"
    },
    "& .MuiTypography-body1": {
      cursor: "pointer",
      fontSize: "0.875rem",
      fontWeight: "500",
      fontFamily:"unset",
      maxWidth: "100%",
      overflow: "hidden !important",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      // marginLeft: "0.5rem",
      "&:hover": {
        color: theme?.palette?.secondaryText?.[100]
      },
      [theme.breakpoints.down("lg")]: {
        // fontSize: "0.65rem",
        fontSize:"0.875rem"
      }
    },
    "& .MuiAccordionSummary-content": {
      maxWidth: "80%",
      gap:"0.5rem",
    },
    "& .MuiList-root": {
      padding: "0",
      background: 'transparent',
    },
    "& li": {
      padding: "0.5rem 0",
      overflow: "hidden",
      width: "100%",
      "& .flag": {
        width: "24px",
        maxWidth: "24px",
        minWidth: "24px"
      },
      "&.sidebarListActive": {
        "& .MuiTypography-body1": {
          color: theme?.palette?.secondaryText?.[100]
        }
      }
    },

  },
  sportsSidebarHeading: {
    height: "100%",
    minHeight: "100%",
    maxHeight: "100%",
    padding: "1rem 0.313rem",
    marginLeft: "38px",
    "& .MuiTypography-h6": {
      height: "64px",
      margin: "0",
      fontSize: "1.25rem",
      fontWeight: "700",
      display: "flex",
      alignItems: "center",
      color: "#ffff",
      [theme.breakpoints.down("lg")]: {
        fontSize: "1.15rem"
      }
    },
    "& span": {
      fontWeight: "600",
      fontSize: "0.875rem"
    }
  },

  sportsMiddile: {
    width: "calc(100%)",
    // margin: "0 0 0 3rem",
    [theme.breakpoints.down("md")]: {
      width: "100%",
      margin: "0",
      position: "relative",
      zIndex: "1"
    }
  },
  sportsMiddileContent: {
    minHeight: "calc(100vh - 240px)",

    [theme.breakpoints.down("md")]: {
      marginTop: "15px"
    }
  },
  circulerLoader: {
    margin: "0 8px",
    "& .MuiSkeleton-root": {
      height: "20px",
      marginBottom: "10px"
    }
  },
  sportImages: {
    height: "20px",
    width: "20px"
  },
  toolTipWrap: {
    background: theme?.palette?.primary2?.color,
    fontSize: "10px",
    fontWeight: "600",
    color: theme?.palette?.secondaryText?.[200]
  },
  toolTipArrow: {
    color: theme?.palette?.primary2?.color
  },
  gameNameStyle: {   
      lineHheight: "1.5 !important",
  cursor: "pointer !important",
  overflow: "hidden !important",
  fontSize: "0.875rem !important",
  maxWidth: "100% !important",
  fontFamily: "unset !important",
  fontWeight: "500 !important",
  whiteSpace: "nowrap !important",
  textOverflow: "ellipsis !important",
  margin: 0  
    },
    notAvailable:{
      color: `${theme?.palette?.primaryText?.[100]} !important`,
      cursor:"auto !important"
    },
    sportNotAvailable:{
      padding:"10px !important"
    },
    categoryName:{
      position:"relative",
      top:"3px"
    },
    gameAccordianSummary:{
      "& .MuiAccordionSummary-content" : {
       margin:"12px 12px 0 0"
     }
    }

}));
