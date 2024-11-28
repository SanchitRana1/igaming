import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  scoreWidth: {
    maxWidth: "70%",
    overflowX: "auto"
  },
  team: {
    paddingLeft: "0px !important",
    "& .MuiTypography-root": {
      fontWeight: "700",
      fontSize: "14px",
      maxWidth: "100%",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      textTransform: "capitalize",
      [theme.breakpoints.down("sm")]: {
        maxWidth: "100%"
      }
    }
  },
  teamAlign: {
    justifyContent: "start"
  },
  scoreAlign: {
    justifyContent: "end"
  },
  sportsCardWarpTopEvent: {
    background: "linear-gradient(90deg, #2F064B 0%, #731C1C 100%)",
    borderRadius: "0.625rem",
    paddingTop: "0.312rem",
    marginBottom: "0.625rem",
    height: "100%",
    cursor: "pointer"
  },
  outcomeContainer: {
    paddingRight: "4px",
    paddingTop: "4px",
    height: "37px",
    "& p,span": {
      fontSize: "0.825rem !important",
      fontWeight: "600 !important"
    }
  },
  btnPrimary: {
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    color: `${theme?.palette?.primaryText?.[200]} !important`,
    background: theme?.palette?.primaryBG?.[300],
    fontSize: "0.625rem",
    fontWeight: "700",
    "&:hover": {
      [theme.breakpoints.down("md")]: {
        background:` ${theme?.palette?.primaryBG?.[300]} !important`,
        color: `${theme?.palette?.primaryText?.[200]} !important`
      },
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
      "& img": {
        display: "none"
      },
      "& span": {
        fontWeight: "700",
        fontSize: "0.625rem",
        color: `${theme?.palette?.secondaryText?.[200]} !important`
      }
    },
    "& span": {
      fontWeight: "700",
      fontSize: "0.625rem",
      color: `${theme?.palette?.primaryText?.[100]} !important`
    }
  },
  btnPrimaryMatchCardMarket: {
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    color: theme?.palette?.primaryText?.[100],
    background: theme?.palette?.primaryBG?.[300],
    fontSize: "0.625rem",
    fontWeight: "700",
    "&:hover": {
      [theme.breakpoints.down("md")]: {
        background: theme?.palette?.primaryBG?.[300],
        color: `${theme?.palette?.primaryText?.[100]} !important`,
      },
      background: theme?.palette?.secondaryBG?.main,
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      "&p":{
        color: `${theme?.palette?.secondaryText?.[200]} !important`,
      },
      "& img": {
        display: "none"
      }
    },
    "& span": {
      fontWeight: "700",
      fontSize: "0.625rem"
    }
  },
  extraMarketOddsLeft: {
    textAlign: "left",
    fontSize: "0.625rem",
    fontWeight: "600",
    textTransform: "capitalize"
  },
  sportsCardHeaderLeft: {
    "& .MuiTypography-root": {
      fontWeight: "600",
      letterSpacing: "0.2px"
    },
    display: "flex",
    alignItems: "center",
    maxWidth: "94%",
    minHeight: "100%",
    height: "100%"
  },

  headingArrowImg: {
    margin: "0 0.313rem",
    width: "10px !important",
    height: "10px !important"
  },
  btnPrimaryActive: {
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    "&:hover": {
      background: theme?.palette?.primaryBG?.[400],
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    },
    "& img": {
      display: "none"
    },
    "& span": {
      fontSize: "0.625rem",
      fontWeight: "700",
      marginLeft: "0.625rem"
    }
  },
  sportsCardWrap: {
    // backgroundColor: theme?.palette?.primaryBG?.[400],
    backgroundColor: ' #202328',
    borderRadius: "0.625rem",
    paddingTop: "0.312rem",
    marginBottom: "0.625rem",
    height: "100%",
    cursor: "pointer"
  },
  sportsLeft: {
    display: "flex"
  },
  sportsCardHeader: {
    minHeight: "24px",
    height: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 0.625rem",
    "& .MuiTypography-root": {
      color: theme?.palette?.primaryText?.[200],
      fontSize: "12px",
      marginLeft: "0",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    },
    "& span": {
      padding: "0 0.313rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    },
    "& img": {
      marginRight: "0.313rem",
      width: "14px",
      height: "13px"
    }
  },
  sportsCardHeaderRight: {
    "& img": {
      marginRight: "0",
      marginLeft: "0.313rem"
    },
    display: "flex"
  },
  sportsLeagueName: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.313rem",
    padding: "0 0.625rem",
    "& .MuiTypography-root": {
      fontSize: "0.75rem",
      color: theme?.palette?.secondaryText?.[100],
      [theme.breakpoints.down("md")]: {
        fontSize: "0.6rem"
      }
    }
  },
  sportsLive: {
    display: "flex",
    justifyContent: "flex-end"
  },
  sportsLeagueRight: {
    display: "flex",
    alignItems: "center",
    "& img": {
      marginLeft: "0.313rem"
    }
  },
  teamName: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 0.625rem"
  },
  teamScore: {
    textAlign: "center",
    width: "100%",
    background: theme?.palette?.primaryBG?.[300],
    borderRadius: "0.625rem",
    padding: "0.313rem 0.625rem",
    margin: "0.19rem 0",
    "& .MuiTypography-root": {
      fontSize: "0.95rem",
      fontWeight: "700"
    }
  },
  emptyteamScore: {
    padding: "0.4rem 0.625rem",
    alignItems: "center",
    display: "flex",
    minHeight: "1.25rem",
    minWidth: "2rem",
    "& .MuiTypography-root": {
      display: "flex",
      alignItems: "center",
      fontSize: "0.95rem",
      fontWeight: "700",
      height: "20px",
      margin: "0.19rem 0"
    }
  },
  teamLeft: {
    minWidth: "100%",
    display: "flex",
    alignItems: "center",
    "& img": {
      marginRight: "0.625rem",
      width: "2rem",
      height: "2rem"
    },
    "& .MuiGrid-root.MuiGrid-item": {
      marginBottom: "0",
      paddingTop: "0"
    }
  },
  sportsMarketWrap: {
    marginBottom: "0.313rem",
    "& span": {
      fontSize: "12px",

      fontWeight: "700",
      marginLeft: "0.625rem"
    }
  },
  sportsOddsWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    overflowX: "auto",
    "& .MuiButton-root": {
      background: theme?.palette?.primaryBG?.[300],
      fontSize: "0.5rem",
      padding: "0.5rem 0.625rem",
      fontWeight: "700",
      width: "100%",
      margin: "0  0.113rem",
      marginLeft: "12px",
      color:"#ffff",
      transition: "none",
      "&:first-child": {
        marginLeft: "0.625rem"
      },
      "&:nth-child(2)": {
        textAlign: "center",
        marginTop: "5px",

        "& span": {
          margin: "0"
        }
      },
      "&:hover": {
        [theme.breakpoints.down("md")]: {
          background: theme?.palette?.primaryBG?.[300],
          color: theme?.palette?.primaryText?.[100],
          // color:"#000",
          "&p":{
            color:"#000"
          },
        },
        background:theme?.palette?.secondaryBG?.main,
        "& img": {
          display: "none"
        }
      }
    }
  },

  extraMarketBtn: {
    width: "1.875rem !important",
    minWidth: "1.875rem",
    height: "2.1rem",
    borderRadius: "0.625rem",
    marginRight: "0.625rem !important",
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      "& span": {
        color: theme?.palette?.secondaryText?.[200],
        fontSize: "18px"
      }
    },
    "& span": {
      fontSize: "18px",
      color: theme?.palette?.secondaryText?.[100],
    }
  },
  extraMarketBtndisabled: {
    cursor: "not-allowed !important",
    pointerEvents: "initial !important"
  },
  extraMarketListWrapper: {
    maxHeight: "200px",
    overflowY: "auto",
    paddingBottom: "10px"
  },
  extraMarketWrap: {
    position: "absolute",
    top: "-6.5rem",
    display: "none",
    width: "100%",
    background: theme?.palette?.primaryBG?.[400],
    zIndex: "1",
    padding: "0.313rem 0",
    transition: "all 1s ease-in-out",
    "& > .MuiGrid-root": {
      padding: " 0.313rem"
    },
    "& .MuiButton-root": {
      marginBottom: "4px",
      justifyContent: "space-between",
      "&:first-child": {
        marginLeft: "0"
      }
    },
    "& span": {
      marginLeft: "0"
    }
  },
  extraMarketWrapActive: {
    top: "2.5rem",
    display: "block",
    zIndex: "1"
  },
  extraMarketCollapse: {
    boxShadow: "-9px 12px 10px 5px rgb(19 5 22)",
    padding: "0 8px"
  },
  livematchDateTime: {
    marginBottom: "2.5rem",
    marginTop: "0.625rem",
    "& .MuiTypography-body1": {
      fontSize: "0.875rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "700",
      textAlign: "center"
    }
  },
  marketText: {
    overflow: "hidden",
    whiteSpace: "nowrap",
    fontSize: "0.625rem",
    textTransform: "capitalize",
    width: "3rem"
  },
  gradientImg: {
    position: "absolute",
    height: "20px",
    width: "20px",
    right: "37px",
    zIndex: "1",
    display: "none"
  },
  lockIcon: {
    color: `${theme?.palette?.primaryText?.[100]} !important`,
    fontSize: "17px",
    // marginLeft: "50%",
    // transform: "translateX(-50%)"
  },
  sportsLeagueDate: {
    "& .MuiTypography-body1": {
      textTransform: "capitalize",
      color: theme?.palette?.secondaryText?.[100],
      fontSize: "0.75rem",
      fontWeight: "700",
      height: "18px"
    },

    padding: "0.313rem 0"
  },
  prelive: {
    color: `${theme?.palette?.primaryText?.[200]} !important`
  },
  animationGreen: {
    margin: "0 0.313rem",
    width: "100%",
    "&.MuiButton-root": {
      "&::before": {
        content: "''",
        position: "absolute",
        right: "-3px",
        top: "0",
        width: "0",
        height: "0",
        borderLeft: "6px solid transparent",
        borderRight: "6px solid transparent",
        borderTop: "6px solid green",
        transform: "rotate(-135deg)",
        animation: "$blink 800ms 6",
        opacity: 0
      }
    }
  },
  animationRed: {
    margin: "0 0.313rem",
    width: "100%",
    "&.MuiButton-root": {
      "&::after": {
        content: "''",
        position: "absolute",
        right: "-3px",
        bottom: "0",
        width: "0",
        height: "0",
        borderLeft: "6px solid transparent",
        borderRight: "6px solid transparent",
        borderTop: "6px solid red",
        transform: "rotate(-50deg)",
        animation: "$blink 800ms 6",
        opacity: 0
      }
    }
  },
  "@keyframes blink": {
    "0%": {
      opacity: 0
    },
    "49%": {
      opacity: 0
    },
    "99%": {
      opacity: 1
    },
    "100%": {
      opacity: 0
    }
  },
  presentScore: {
    color: theme?.palette?.secondaryText?.[100],
  },
  scoreHeader: {
    color: "#67627b",
    padding: "0 0.625rem",
    textWrap: "nowrap"
  },
  setScoreWrap: {
    display: "flex",
    maxWidth: "100%",
    "& .MuiGrid-item": {
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    },
    "&::-webkit-scrollbar": {
      height: "4px",
      [theme.breakpoints.down("sm")]: {
        height: "2px"
      }
    }
  },
  allScoreWrap: {
    display: "flex",
    width: "100%"
  },
  leagueStyle: {
    color: `${theme?.palette?.secondaryText?.[100]} !important`,
  }
}));
