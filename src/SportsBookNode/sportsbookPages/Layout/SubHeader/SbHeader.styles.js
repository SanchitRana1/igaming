import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  sportbtn: {
    display: "flex",
    flexDirection: "column",
    rowGap: "0.5rem",
    "& .MuiTypography-root": {
      fontFamily: "Poppins",
      fontSize: "10px",
      textTransform: "capitalize",
      fontWeight: "500",
      lineHeight: "15px",
      letterSpacing: "0em",
      textAlign: "center",
      color:theme?.palette?.primaryText?.[100],
      maxWidth: "100%",
      textWrap: "wrap"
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
  searchButton: {
    borderRadius: "0.625rem !important",
    textTransform: "none !important",
    background: `${theme?.palette?.secondaryBG?.main } !important`,
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    fontWeight: "700 !important",
    padding: "0.3rem 0.8375rem !important",
    "&:hover": {
      background: theme?.palette?.primaryBG?.[300],
      color: theme?.palette?.primaryText?.[100]
    },
    [theme.breakpoints.up("md")]: {
      marginRight: "8px"
    },
    [theme.breakpoints.down("md")]: {
      "&:hover": {
        background: "none",
        color: theme?.palette?.primaryText?.[100]
      },
      background: "none",
      minWidth: "unset",
      padding: "0 0.625rem",
      color:theme?.palette?.primaryText?.[100],
      fontSize: "0"
    }
  },
  toolTipWrap: {
    background: theme?.palette?.primary2?.color,
    fontSize: "10px",
    fontWeight: "600",
    color:theme?.palette?.secondaryText?.[200]
  },
  toolTipArrow: {
    color: theme?.palette?.primary2?.color
  },
  sportsBookSubHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: theme?.palette?.primaryBG?.[400],
    padding: "1rem",
    position: "sticky",
    top: "70px",
    zIndex: "5",
    [theme.breakpoints.down("sm")]: {
      top: "70px"
    },
    [theme.breakpoints.up("md")]: {
      top: "70px",
      padding: "0.5rem",
    }
  },
  sportsBookSubHeaderLeft: {
    display: "flex",
    "& a": {
      padding: "0 0.6rem",
      position: "relative",
      display: "flex",
      alignItems: "center",
      textDecoration: "none",
      "& img": {
          width: "25px",
          height: "25px",
        "&:nth-child(2)": {
          display: "none"
        }
      },
      [theme.breakpoints.down("md")]: {
        padding: "0 0.4rem"
      }
    },
    "& .MuiButtonBase-root": {
      padding: "0 0.6rem",
      position: "relative",
      display: "flex",
      alignItems: "center",
      minWidth: "auto",
      "& img": {
        width: "23px"
      },
      [theme.breakpoints.down("md")]: {
        padding: "0 0.4rem"
      }
    },
    [theme.breakpoints.down("lg")]: {
      overflowX: "auto"
    },
    [theme.breakpoints.down("md")]: {
      maxWidth: "80%",
      overflowX: "auto",
      whiteSpace: "nowrap"
    },
    [theme.breakpoints.down("sm")]: {
     marginTop:"4px"
    }
  },
  sportsBookSubHeaderRight: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    "& a": {
      display: "flex",
      alignItems: "center",
      color:theme?.palette?.primaryText?.[100],
      textDecoration: "none",
      padding: "0 0.625rem",
      "& img": {
        marginRight: "0.3125rem"
      },
      "& .MuiTypography-body1": {
        fontSize: "0.875rem",
        fontWeight: "700",
        [theme.breakpoints.down("xl")]: {
          display: "none"
        }
      },

      "&:hover": {
        color: theme?.palette?.secondaryText?.[100]
      }
    },
    "& div": {
      display: "flex",
      alignItems: "center",
      marginRight: "2px",
      color:theme?.palette?.primaryText?.[100],
      textDecoration: "none",
      padding: "0 0.625rem",
      "& img": {
        marginRight: "0.3125rem"
      },
      "& .MuiTypography-body1": {
        fontSize: "0.875rem",
        fontWeight: "700",
        paddingLeft: "26px",
        [theme.breakpoints.down("xl")]: {
          display: "none"
        },     
      },
      "&:hover": {
        color: theme?.palette?.secondaryText?.[100]
      }
    },
    "& .MuiBox-root": {
      cursor: "pointer"
    }
  },
  link: {
    display: "flex",
    alignItems: "center",
    color:theme?.palette?.primaryText?.[100],
    textDecoration: "none",
    padding: "0 0.625rem",
    cursor: "pointer",
    "& img": {
      marginRight: "0.3125rem",
      width: "25px",
      height: "25px"
    },
    "& .MuiTypography-body1": {
      fontSize: "0.875rem",
      fontWeight: "700",
      [theme.breakpoints.down("xl")]: {
        display: "none"
      }
    },

    "&:hover": {
      color: theme?.palette?.secondaryText?.[100]
    }
  },
  sportsMegaMenuContent: {
    maxHeight: "calc(100vh - 172px)",
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    rowGap: "0.5rem",
    overflowY: "auto",
    "& a": {
      color:theme?.palette?.primaryText?.[100],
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
  sportsMegaMenu: {
    position: "absolute",
    width: "100%",
    background: theme?.palette?.primaryBG?.[400],
    minHeight: "16.375rem",
    padding: "2rem",
    zIndex: "5",
    top: "59px",
    display: "none",
    [theme.breakpoints.down("md")]: {
      padding: "0.625rem"
    }
  },
  sportsMegaMenuActive: {
    display: "block",
    width: "100%",
    position: "absolute",
    top: "50px",
    background: theme?.palette?.primaryBG?.[400],
    zIndex: "3",
    boxShadow: "1px 7px 14px 4px rgb(23 13 28 / 64%)",
    borderBottomLeftRadius: "10px",
    borderBottomRightRadius: "10px"
  },
  activeLink: {
    color: `${theme?.palette?.primary2?.color} !important`
  },
  activeItem: {
    cursor: "pointer"
  },
  activeImg: {
    position: "relative",
    "& img": {
      position: "absolute"
    }
  },
  rotateImg: {
    "& img": {
      transform: "rotate(180deg)"
    }
  },
  mybetImg: {
    height: "20px",
    width: "20px",
    transform: "rotate(10deg)"
  },
  liveIconImg: {
    marginTop: "4px"
  },
  favouriteImg: {
    height: "20px",
    width: "20px"
  }
}));
