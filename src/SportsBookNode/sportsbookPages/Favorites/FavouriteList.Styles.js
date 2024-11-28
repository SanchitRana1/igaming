import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  resultPageWrap: {
    padding: "0.625rem 0",
    minHeight: "calc(100vh - 410px)"
  },
  sportsAccordianHeading: {
    display: "flex",
    alignItems: "center",
    padding: "0.625rem 0.313rem",
    color:"#ffff",
    position:"relative",
    top:"14px",
    "& img": {
      marginRight: "0.625rem",
      width: "1.375rem"
    },
    "& .MuiTypography-body1": {
      fontWeight: "700"
    }
  },
  customDropdown: {
    "& .MuiPaper-root": {
      background:  theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      "& li": {
        "& img": {
          marginRight: "0.625rem"
        },
        "& .MuiTypography-body1": {
          fontSize: "0.75rem",
          "&:hover": {
            color:  theme?.palette?.secondaryText?.[100]
          }
        }
      }
    }
  },
  noGamesMsgWrap: {
    textAlign: "center",
    "& h1": {
      fontSize: "1rem",
      fontWeight: "500",
      color: "#574264"
    }
  },

  sportsBookSubHeaderRight: {
    marginTop:"8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "left",
    padding: "10px 10px",
    background: "#2b2e3b",
    width: "max-content",
    borderRadius: "10px",
    [theme.breakpoints.down("sm")]: {
width:"100% !important",
padding:"4px 18px !important",
overflowX:"auto !important",
textWrap:"noWrap",
// marginTop:"8px"
    },
    // padding: ".5rem",
    "& a": {
      display: "flex",
      alignItems: "center",
      color: theme?.palette?.primaryText?.[100],
      textDecoration: "none",
      padding: "0 0.625rem",
      "& img": {
        marginRight: "0.3125rem"
      },
      "& .MuiTypography-body1": {
        fontSize: "0.875rem",
        fontWeight: "700",
        // [theme.breakpoints.down("xl")]: {
        //   display: "none"
        // }
      },

      "&:hover": {
        color: theme?.palette?.secondaryText?.[100]
      }
    },
    "& div": {
      display: "flex",
      alignItems: "center",
      // marginRight: "2px",
      color: theme?.palette?.primaryText?.[100],
      textDecoration: "none",
      // padding: "0 0.625rem 0 0",
      "& img": {
        marginRight: "0.3125rem"
      },
      "& .MuiTypography-body1": {
        fontSize: "0.875rem",
        fontWeight: "700",
        paddingLeft: "6px",
        // [theme.breakpoints.down("xl")]: {
        //   display: "none"
        // }
      },
     
    },
    "& p": {
      "&:hover": {
        color: theme?.palette?.secondaryText?.[100]
      }
    },
    "& .MuiBox-root": {
      cursor: "pointer"
    }
  },
  activeItem: {
    cursor: "pointer",
    padding: ".6rem 1rem !important",
    borderRadius: "3rem",
    "&:hover": {
      background: "#1f2330 !important",
    }
  },
  favouriteImg: {
    height: "20px",
    width: "20px"
  },
  activeLink: {
    color: `${theme?.palette?.primary2?.color} !important`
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
  mybetImg: {
    height: "20px",
    width: "20px",
    transform: "rotate(10deg)",
    marginBottom: "2px",
    marginLeft: "5px"
  },
  countryImg: {
    height: "20px",
    width: "20px",
  },
  sportsMegaMenuContent: {
    maxHeight: "calc(100vh - 172px)",
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    rowGap: "0.5rem",
    overflowY: "auto",
    [theme.breakpoints.down("lg")]: {
      justifyContent: "space-between"
    },
    "& a": {
      color: theme?.palette?.primaryText?.[100],
      textDecoration: "none",
      textAlign: "center",
      padding: "0.625rem 1.25rem",
      "& .MuiTypography-body1": {
        fontSize: "0.75rem"
      },
      "& img": {
        width: "24px"
      }
    },
    [theme.breakpoints.up("md")]: {
      margin: "3% 0",
      display: "flex",
      rowGap: "1.5rem",
      overflowY: "auto",
      maxHeight: "30vh",
      padding: "0 5%"
    },
    [theme.breakpoints.up("lg")]: {
      padding: "0 14%"
    }
  },
  sportbtnWrap: {
    maxWidth: "25%",
    minWidth: "25%",
    justifyContent: "center",
    display: "flex",
    alignItems: "center",
    minHeight: "70px",
    [theme.breakpoints.up("lg")]: {
      maxWidth: "15%",
      minWidth: "15%"
    },
    [theme.breakpoints.up("xl")]: {
      maxWidth: "12%",
      minWidth: "12%"
    },
    "& .MuiButtonBase-root": {
      padding: "0 0.6rem",
      position: "relative",
      display: "flex",
      alignItems: "center",
      minWidth: "auto",
      "& img": {
        width: "23px"
      }
    }
  },
  sportbtn: {
    display: "flex",
    flexDirection: "column",
    rowGap: "0.5rem",
    "& .MuiTypography-root": {
      // fontFamily: "Poppins",
      fontSize: "10px",
      fontWeight: "600",
      textTransform: "capitalize",
      lineHeight: "15px",
      letterSpacing: "0em",
      textAlign: "center",
      color: theme?.palette?.primaryText?.[100],
      maxWidth: "100%",
      textWrap: "wrap"
    }
  },
}));
