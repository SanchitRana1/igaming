import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  countryList: {
    overflow: "auto",
    maxHeight: "calc(100vh - 412px)"
  },
  countryLeagueContainer: {
    width: "100%",
    position:"relative"
  },
  byCountryContainer: {
    marginTop: "0.5rem",
    "& .MuiGrid-container": {
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      rowGap: "0.5rem",
      columnGap: "0.5rem",
      margin: "0.5rem 0 1rem 0",
      "& .MuiButtonBase-root": {
        // background: theme?.palette?.primaryBG?.[450],
        borderRadius: "8px",
        minHeight: "32px",
        minWidth: "auto",
        color: theme?.palette?.primaryText?.[100],
        fontSize: "14px",
        fontWeight: "600",
        textTransform: "capitalize",
        margin: "0",
        padding: "0 0.6rem",
        "&.active": {
          // background: theme?.palette?.primary2?.color,
          color: `${theme?.palette?.secondaryText?.[200]} !important`
        }
      }
    },
    "& .MuiButtonBase-root": {
      background: "#1a1d29",
      borderRadius: "8px",
      minHeight: "36px",
      color: `${theme?.palette?.primaryText?.[100]} !important`,
      fontSize: "14px",
      fontWeight: "600",
      textTransform: "capitalize",
      margin: "0",
      padding: "0 1rem",
      "&.active": {
        background: theme?.palette?.primary2?.color,
        color: `${theme?.palette?.secondaryText?.[200]} !important`
      },
      "& .MuiSvgIcon-root": {
        color: theme?.palette?.secondaryText?.[100],
        transform: "rotateZ(270deg)"
      }
    },
    "& .MuiAccordionDetails-root": {
      padding: "0",
      background: theme?.palette?.primaryBG?.[400],
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      textAlign: "center"
    },
    "& .MuiAccordion-root.Mui-expanded": {
      margin: "0"
    },
    "& .MuiAccordion-root::before": {
      top: "0"
    },
    "& .MuiAccordionSummary-content": {
      display: "flex",
      alignItems: "center",
      "& .flag,img": {
        width: "22px",
        height: "22px",
        marginRight: "0.5rem",
        transform: "scale(1)"
      }
    }
  },
  tabContainer: {
    "& .tab":{
      fontWeight:"600 !important"
    },
    "& .MuiTabs-flexContainer": {
      justifyContent: "space-between",
      overflowX:"auto"
    },
    "& .MuiTabs-indicator": { display: "none" }
  },
  tab: {
    color: theme?.palette?.primaryText?.[100],
    border: "none",
    outline: "none",
    minWidth: "48%",
    height: "40px",
    maxHeight: "40px",
    minHeight: "40px",
    textTransform: "capitalize",
    background: theme?.palette?.primaryBG?.[400],
    margin: "0.5rem 0",
    borderRadius: "10px",
    fontWeight: "700",
    fontSize: "12px",
    "&.active": {
      color: `${theme?.palette?.secondaryText?.[100]} !important`
    },
    "& .MuiTab-iconWrapper": {
      width: "24px",
      height: "24px"
    }
  },
  selectedTabData: {
    top: "73px",
    padding: "0 0.625rem",
    right: "0",
    maxWidth: "100%",
    marginTop: "0.5rem",
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "10px",
    overflowY: "scroll",
    position: "absolute",
    zIndex: "15",
    minWidth: "100%",
    boxShadow: "0px 8px 20px 2px #1a1d29",
    height:"400px",
    "& .MuiTypography-root": {
      fontWeight: "600",
      fontSize: "14px"
    },
    "& .sportsAccordianFilterWrap": {
      paddingBottom: "0rem"
    }
  },
  leagues: {
    cursor: "pointer",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    columnGap: "1rem",
    textDecoration: "none",
    color: theme?.palette?.primaryText?.[100],
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: "21px",
    height: "48px",
    minHeight: "48px",
    padding: "0.25rem 0rem 0.25rem 1.5rem",

    "&.active": {
      color: theme?.palette?.secondaryText?.[100]
    }
  },
  leaguesList: {
    maxHeight: "100%",
    overflowY: "auto",
    display: "coloumn",
    flexDirection: "column",
    rowGap: "0.5rem",
    "& a":{
      color: "#fff",
      textDecoration: "none"
    }
  },
  sportImages: {
    height: "25px",
    width: "25px"
  }
}));
