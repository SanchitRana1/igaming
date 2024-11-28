import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  filterLeft: {
    [theme.breakpoints.down(1024)]: {
      minWidth: "100%"
    }
  },
  filterRight: {
    flexGrow: "1",
    maxWidth: "calc(100% - 267px)",

    [theme.breakpoints.down(1024)]: {
      flexGrow: "1",
      minWidth: "100%",
      maxWidth: "100%"
    }
  },
  btnPrimary: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: theme?.palette?.primaryBG?.[400],
    color: theme?.palette?.primaryText?.[100],
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: "#fff",
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  btnPrimaryActive: {
    borderRadius: "0.625rem",
    color: theme?.palette?.secondaryText?.[200],
    padding: "0.5rem 0.9375rem",
    background:theme?.palette?.secondaryBG?.main,
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    }
  },
  sportsAccordianFilterWrap: {
    flexWrap: "nowrap",
    // backgroundColor: theme?.palette?.primaryBG?.[500],
    position: "sticky",
    top: "70px",
    zIndex: "3",
    rowGap: "1rem",
    padding: "0.625rem 0",
    whiteSpace: "nowrap",
    marginBottom: "0.625rem",
    [theme.breakpoints.up("md")]: {
      padding: "0.525rem 0 0 0",
      whiteSpace: "nowrap",
      marginBottom: "0rem",
    },
    "&  .MuiButtonBase-root": {
      marginRight: "0.313rem",
      fontSize: "0.775rem",
      fontWeight: "600",
      textTransform: "capitalize",
      background:theme?.palette?.primaryBG?.[300],
      color:theme?.palette?.primaryText?.[100],
      [theme.breakpoints.down("md")]: {
        fontSize: "0.675rem"
      },
      "& img": {
        marginRight: "0.625rem",
        width: "1.25rem",
        height: "1.25rem"
      }
    },
    "& .MuiTabs-scrollButtons.Mui-disabled": {
      opacity: "0.3",
      display: "none"
    },
    [theme.breakpoints.down(1024)]: {
      top: "0px",
      flexWrap: "wrap",
      maxWidth: "100%",
      minWidth: "100%",
      marginBottom: "0.625rem"
    },
    [theme.breakpoints.down("sm")]: {
      marginTop:"4px"
     },
    "& .MuiTabScrollButton-root": {
      marginRight: "6px !important"
    }
  },
  popularCountriesBtn: {
    "&.Mui-disabled": {
      backgroundColor:theme?.palette?.secondaryBG?.main,
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    }
  },
   sportImages: {
    height: "20px",
    width: "20px"
  },
  activeDefaultSport: {
     filter:"invert(1)"
   }
}));
