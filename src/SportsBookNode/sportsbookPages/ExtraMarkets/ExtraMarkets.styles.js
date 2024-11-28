import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  matchLoader: {
    display: "flex",
    justifyContent:'center',
    flexDirection: "column",
    rowGap: "0.5rem",
    marginTop: "0.5rem",
    height: "calc(100vh - 300px)",
    "& .MuiGrid-root": {
      width: "100%",
      height: "33.33%",
      display: "inline-block"
    },
    "& .MuiSkeleton-root": {
      width: "100%",
      height: "100%",
      minHeight: "100%",
      maxHeight: "100%",
      transform: "translateY(0px)"
    }
  },
  variantContainer: {
    margin: "1rem  0 0.5rem 0",
    display: "flex",
    flexWrap: "wrap",
    columnGap: "8px"
  },
  videoIcon: {
    cursor: "pointer",
    display: "flex"
  },
  liveStream: {
    width: "100% !important",
    position: "relative !important",
    transform: "translate(0px, 0px) !important"
  },
  btnPrimary: {
    background: theme?.palette?.primaryBG?.[300],
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    color: theme?.palette?.primaryText?.[100],
    fontWeight: "600",
    fontSize: "0.875rem",
    textTransform: "capitalize",
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
    },
    "&.active": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  btnPrimaryActive: {
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    textTransform: "capitalize",
    color: theme?.palette?.secondaryText?.[200],
    fontWeight: "600",
    "&:hover": {
      background: theme?.palette?.primaryBG?.[400],
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    },
    "& .MuiTypography-body1": {
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      textTransform: "capitalize"
    },
    "& span": {
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    }
  },
  countryFilter: {
    overflowX: "auto",
    whiteSpace: "nowrap",
    padding: "0.625rem 0.5rem",
    zIndex: "1",
    display: "flex",
    borderRadius: "0.625rem",
    position: "sticky",
    top: "-18px",
    background: "#212532",
    // zIndex: "5",
    "& .MuiTabScrollButton-root": {
      marginRight: "0px !important",
      width: "20px"
    },
    "& .MuiButtonBase-root": {
      marginRight: "0.625rem",
      "& span": {
        "& img": {
          width: "0.75rem",
          marginRight: "0.313rem"
        }
      },
      "& .MuiSvgIcon-root": {
        color: theme?.palette?.secondaryText?.[100],
      },
      "& > img": {
        marginRight: "0.313rem"
      },
      [theme.breakpoints.down("md")]: {
        lineHeight: "1.625rem"
      }
    },
    [theme.breakpoints.down("xl")]: {
      overflowX: "auto",
      whiteSpace: "nowrap"
    },
    [theme.breakpoints.down("sm")]: {
      top: "96px"
    }
  },
  customDropdown: {
    "& .MuiPaper-root": {
      background: theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      "& li": {
        "& img": {
          marginRight: "0.625rem"
        },
        "& .MuiTypography-body1": {
          fontSize: "0.75rem",
          "&:hover": {
            color: theme?.palette?.secondaryText?.[100],
          }
        }
      }
    }
  },
  liveMtchAccordian: {
    marginBottom: "0.625rem",
    "& .MuiButtonBase-root": {
      borderRadius: "0.525rem",
      minHeight: "2rem"
    },
    "& .MuiAccordionSummary-root": {
      background: theme?.palette?.primaryBG?.[400],
    },
    "& .MuiTypography-root": {
      fontSize: "0.675rem",
      fontWeight: "700"
    },
    "& .MuiAccordionSummary-content": {
      margin: "0"
    },
    "& .MuiCollapse-root": {
      background: theme?.palette?.primaryBG?.[400],
      borderBottomLeftRadius: "0.625rem",
      borderBottomRightRadius: "0.625rem"
    },
    "& .MuiCollapse-wrapperInner": {
      // background: "#17091f"
      background:"#000"
    },
    "& .MuiPaginationItem-root": {
      borderRadius: "2rem"
    }
  },
  sportsAccordianHeading: {
    display: "flex",
    alignItems: "center",
    "& .MuiTypography-body1": {
      fontSize: "0.875rem",
      fontWeight: "600",

    },
    "& img": {
      marginRight: "0.313rem"
    }
  },
  LiveSportsCardHeader: {
    display: "flex",
    alignItems: "center",
    padding: "0 0.5rem",
    "& .MuiTypography-root": {
      color: theme?.palette?.primaryText?.[200],
      fontSize: "0.625rem",
      marginLeft: "0",
      maxWidth: "7.5rem",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      [theme.breakpoints.down("lg")]: {
        maxWidth: "6rem"
      },
      [theme.breakpoints.down("md")]: {
        maxWidth: "100%"
      }
    },
    "& span": {
      padding: "0 0.313rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    },
    "& img": {
      marginRight: "0.313rem"
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  sportsCardWrap: {
    backgroundColor: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    margin: "0.625rem 0",
    cursor: "pointer",
    padding: "0.625rem 0"
  },
  sportsCardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.125rem",
    padding: "0 0",
    [theme.breakpoints.down("lg")]: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "0.125rem",
      padding: "0 0"
    },
    "& .MuiTypography-root": {
      color: theme?.palette?.primaryText?.[200],
      fontSize: "12px",
      marginLeft: "0",
      maxWidth: "7.5rem",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      [theme.breakpoints.down("lg")]: {
        maxWidth: "6rem"
      },
      [theme.breakpoints.down("md")]: {
        maxWidth: "100%"
      }
    },
    "& span": {
      padding: "0 0.313rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    },
    "& img": {
      marginRight: "0.313rem"
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  liveMatchLeagueName: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.225rem",
    "& .MuiTypography-root": {
      color: theme?.palette?.primaryText?.[200],
      fontSize: "0.625rem",
      marginLeft: "0",
      maxWidth: "7.5rem",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    },
    "& span": {
      padding: "0 0.313rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    },
    "& img": {
      marginRight: "0.313rem"
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  sportsLeagueName: {
    display: "flex",
    alignItems: "center",
    marginBottom: "0.313rem",
    padding: "0 0.625rem 0.313rem",
    borderBottom: `1px solid ${theme?.palette?.primaryText?.[200]} `,
    "& .MuiTypography-root": {
      fontSize: "0.75rem",
      color: theme?.palette?.secondaryText?.[100],
      [theme.breakpoints.down("md")]: {
        fontSize: "0.6rem"
      }
    }
  },
  sportsLeagueRight: {
    "& img": {
      marginLeft: "0.313rem"
    }
  },
  teamName: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.313rem",
    padding: "0 0.625rem",
    width: "100%"
  },
  teamScore: {
    background: theme?.palette?.primaryBG?.[300],
    borderRadius: "0.625rem",
    padding: "0.313rem 0.625rem",
    marginLeft: "0.313rem",
    "& .MuiTypography-root": {
      fontSize: "0.75rem",
      fontWeight: "700"
    }
  },
  teamLeft: {
    display: "flex",
    alignItems: "center",
    width: "80%",
    "& img": {
      marginRight: "0.625rem",
      width: "1.25rem",
      height: "1.25rem"
    },
    "& .MuiTypography-root": {
      fontWeight: "700",
      fontSize: "0.675rem",
      maxWidth: "90%",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  },
  teamScoreWrap: {
    display: "flex"
  },

  liveExtraMarketWrap: {
    padding: "0.625rem 0.625rem 0",
    borderTop: `1px solid  ${theme?.palette?.primaryText?.[200]} !important`,
    marginTop: "0.513rem",
    "& .MuiButtonBase-root": {
      background: theme?.palette?.primaryBG?.[300],
      "& .MuiSvgIcon-root": {
        color: theme?.palette?.secondaryText?.[100],
      }
    },
    "& .MuiPaper-root": {
      boxShadow: "none"
    },
    "& .MuiAccordionDetails-root": {
      padding: "0",
      background: theme?.palette?.primaryBG?.[400],
    },
    "& span": {
      // color: " #949494",
      fontSize: "0.675rem",
      fontWeight: "700"
    },
    "& .MuiCollapse-wrapperInner": {
      boxShadow: "none"
    },
    "& .MuiAccordionSummary-content": {
      flexGrow: "unset"
    }
  },
  liveOddsListing: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    margin: "0.3rem 0",
    "& .MuiButtonBase-root": {
      width: "100%",
      margin: "0 0.313rem",
      gap: '10px',
      fontSize: "0.68rem",
      minHeight: "auto !important",
      "&:hover": {
        background: theme?.palette?.secondaryBG?.main,
      },
      "& .MuiSvgIcon-root": {
        fontSize: "1.25rem"
      }
    }
  },
  liveOddsWrap: {
    marginBottom: "0.213rem"
  },
  liveMatchBanner: {
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    padding: "0.625rem",
    marginBottom: "1.25rem",
    [theme.breakpoints.down("sm")]: {
      marginTop: "14px"
    }
  },
  liveMatchTime: {
    fontWeight: "700",
    fontSize: "15px",
    lineHeight: "18px",
    color: `${theme?.palette?.primaryText?.[200]} !important`,
    display: "flex",
    justifyContent: "center",
    margin: "15px 15px 0px 0px",
    alignItems: "center",
    gap: "0.5rem",
    "& .MuiTypography-body1": {
      color: theme?.palette?.secondaryText?.[100],
      fontSize: "0.75rem !important",
      marginLeft: "8px",
      fontWeight: "700"
    }
  },
  sportsLeft: {
    display: "flex",
    alignItems: "center",
    "& .MuiTypography-body1": {
      maxWidth: "12.5rem",
      fontWeight: "600",
      letterSpacing: "0.2px"
    }
  },
  locationFlagWrap: {
    "& img": {
      width: "15px",
      height: "15px"
    }
  },
  liveTeamDetails: {
    display: "flex",
    flexWrap: "nowrap",
    width: "auto",
    marginBottom: "0rem",
    justifyContent: "center",
    "& .MuiTypography-body1": {
      fontWeight: "700",
      fontSize: "0.875rem",
      textAlign: "center",
      [theme.breakpoints.down("md")]: {
        fontSize: "0.75rem"
      }
    }
  },
  prematchTeamDetails: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "1.2rem",
    width: "auto",
    marginBottom: "0rem",
    "& h6": {
      color: '#fff',
      fontWeight: 600,
      fontSize: "15px",

    },
    "& .MuiTypography-body1": {
      fontWeight: "700",
      fontSize: "0.875rem",
      textAlign: "center",
      [theme.breakpoints.down("md")]: {
        fontSize: "0.75rem"
      }
    },
    [theme.breakpoints.down("sm")]: {
      flexDirection: "row"
    }
  },
  liveTeamLeftWrap: {
    display: "flex",
    // flexDirection: "column",
    justifyContent: "space-between",
    width: "100%",
    marginLeft: "0 !important",
  },
  liveTeamLeft: {
    display: "flex !important",
    flexDirection: "column !important",
    alignItems: 'start !important',
    marginTop: "0.2rem",
    alignItems: "start",
    marginBottom: "0.5rem",
    "& img": {
      width: "37px",
      height: "37px",
      // marginLeft: "25px",
      marginBottom: "0.5rem"
    },
    "& .MuiTypography-body1": {
      fontSize: "0.95rem",
      fontWeight: "700",
      textAlign: "start",
      overflow: "hidden",
      // height: "100%",
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      color: "#fff",
      // maxWidth: "50%",,
      // marginLeft: "25px",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
      [theme.breakpoints.down("sm")]: {
        justifyContent: "start",
        fontSize: "0.625rem",
        textWrap: "wrap",
        width: "70px",
        // marginLeft: "25px"
      }
    },
    [theme.breakpoints.down("sm")]: {
      width: "30%"
    }
  },
  liveTeamRight: {
    display: "inline-grid",
    alignItems: "center",
    marginBottom: "8px",
    marginTop: "0.2rem",
    marginRight: "25px",
    "& img": {
      width: "37px",
      height: "37px",
      marginLeft: "20px",
      marginBottom: "0.5rem"
    },
    "& .MuiTypography-body1": {
      fontSize: "0.900rem",
      wordBreak: "break-word",
      [theme.breakpoints.down("sm")]: {
        fontSize: "0.625rem"
      }
    }
  },

  teamCenter: {
    color: theme?.palette?.secondaryText?.[100],
    whiteSpace: "nowrap",
    padding: "0 10px",
    "& .MuiTypography-body1": {
      [theme.breakpoints.down("md")]: {
        fontSize: "0.625rem"
      }
    }
  },
  sportsAccordian: {
    "& .MuiAccordion-root": {
      background: "transparent",
      boxShadow: "none",
      position: "relative",
      justifyContent: "flex-start",
      "&:before": {
        display: "none"
      }
    },
    "& .MuiSvgIcon-root": {
      color: `${theme?.palette?.secondaryText?.[100]} !important`,
      height: "20px",
      width: "20px",
      "&:hover": {
        color: `${theme?.palette?.primary?.[300]} !important`
      }
    },
    "& .MuiAccordionSummary-root": {
      top: "8px",
      justifyContent: "flex-start",

      borderRadius: "10px",
      marginBottom: "2px",
      minHeight: "30px",
      margin: "10px 0",
      paddingLeft: "4px",
      "& .MuiAccordionSummary-content": {
        margin: "0",
        display: "contents",
        [theme.breakpoints.down("md")]: {
          margin: "0"
        }
      }
    },
    "& .MuiAccordionDetails-root": {
      padding: "0"
    }
  },

  liveOddsMarketListing: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.2rem",
    padding: "0px 0px 0px",
    "& .MuiButtonBase-root": {
      background: theme?.palette?.primaryBG?.[300],
      width: "100%",
      padding: "0.5rem 0.5375rem",
      display: "flex",
      gap: '10px',
      alignItems: "center",
      margin: "0 .313rem 0 0",
      justifyContent: "space-between",
      "& .MuiSvgIcon-root": {
        justifyContent: "center",
        display: "flex",
        width: "100%"
      },
      "& .MuiTypography-body1": {
        margin: "0",
        fontSize: "0.625rem",
        fontWeight: "600",
        [theme.breakpoints.down("sm")]: {
          fontSize: "0.6rem"
        }
      },
      "& span": {
        margin: "0",
        fontSize: "0.75rem",
        fontWeight: "700"
      },
      "&:hover": {
        background: `${theme?.palette?.secondaryBG?.main} !important`,
        color: `${theme?.palette?.secondaryText?.[200]} !important`,
        "& .MuiSvgIcon-root": {
          color: `${theme?.palette?.primary?.[300]} !important`
        },
        [theme.breakpoints.down("md")]: {
          background: theme?.palette?.primaryBG?.[300],
          color: theme?.palette?.primaryText?.[100]
        },
        "& .MuiTypography-body1": {
          color: theme?.palette?.secondaryText?.[200],
          [theme.breakpoints.down("md")]: {
            color: theme?.palette?.secondaryText?.[200],
          }
        },
        "& span": {
          color: theme?.palette?.secondaryText?.[200],
          [theme.breakpoints.down("md")]: {
            color: theme?.palette?.secondaryText?.[200],
          }
        }
      }
    }
  },
  sportsWizardWrap: {
    "& img": {
      width: "100%"
    }
  },
  extraMarketContent: {
    [theme.breakpoints.down("md")]: {
      flexDirection: "row-reverse"
    }
  },
  extraMarketColWrap: {
    overflowY: 'scroll',
    paddingBottom: '1rem',
    [theme.breakpoints.down("lg")]: {
      order: 1,
      marginTop: "5px"
    }
  },
  extraMarketCol: {
    minHeight: "100%",
    [theme.breakpoints.up("sm")]: {
      overflow: "auto",
      maxHeight: "calc(100vh - 262px)",
      MsOverflowStyle: "none",
      scrollbarWidth: "none"
    },
    [theme.breakpoints.down("xl")]: {
      order: 2
    },
    "& .infinite-scroll-component__outerdiv": {
      "& .infinite-scroll-component": {
        MsOverflowStyle: "none",
        scrollbarWidth: "none"
      }
    }
  },
  liveMatchesCol: {
    [theme.breakpoints.down("lg")]: {
      order: 3
    }
  },
  widgetCol: {
    [theme.breakpoints.down("xl")]: {
      order: 1
    }
  },
  sportsFilterCol: {
    [theme.breakpoints.down("lg")]: {
      order: 2
    }
  },
  statisticsContent: {
    position: "relative",
    zIndex: 1
  },
  liveScore: {
    // display: "flex",
    justifyContent: "center",
    position: "relative",
    alignItems: "center",
    overflowX: "auto",
    padding: "40px 0px 0px 0px!important",
    "& .MuiTypography-body1": {
      padding: "4px 12px",
      background: "transparent",
      borderRadius: "10px",
      color: theme?.palette?.primaryText?.[100],
      fontSize: "0.95rem",
      fontWeight: "700",
      margin: "6px 0px",
      textWrap: "nowrap"
    },
    "&::-webkit-scrollbar": {
      height: "4px"
    },
    [theme.breakpoints.down("sm")]: {
      marginTop: "0.625rem",
      width: "40%"
    }
  },
  finalScore: {
    display: "flex",
    justifyContent: "center",
    "&.MuiTypography-body1": {
      fontWeight: "700",
      color: theme?.palette?.primaryText?.[100],
      height: "30px",
      width: "25px",
      padding: "6px 20px",
      fontSize: "0.75rem",
      borderRadius: "10px",
      backgroundColor: theme?.palette?.primaryBG?.[300]
    }
  },
  presentScore: {
    "&.MuiTypography-body1": {
      color: theme?.palette?.secondaryText?.[100],
      fontSize: "0.75rem"
    }
  },
  circulerLoader: {
    display: "flex",
    columnGap: "0.5rem",
    minWidth: "100%",
    "& .MuiSkeleton-root": {
      minHeight: "2.8rem"
    }
  },

  priceBtn: {
    margin: "0 0.313rem",
    width: "100%",
    "& .MuiButton-root": {
      position: "relative",
      minHeight: "40px"
    }
  },

  animationGreen: {
    margin: "0 0.313rem",
    width: "100%",
    "& .MuiButton-root": {
      position: "relative",
      minHeight: "40px",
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
    "& .MuiButton-root": {
      position: "relative",
      minHeight: "40px",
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

  noGamesMsgWrap: {
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    "& h1": {
      fontSize: "1rem",
      fontWeight: "500",
      width: "100%",
    }
  },
  setScoreHeading: {
    "&.MuiTypography-root": {
      background: "transparent",
      color: "#67627b",
      marginBottom: "10px"
    }
  },
  liveMatchLocationImage: {
    "& img": {
      width: "18px",
      height: "18px",
      marginBottom: "5px"
    }
  },
  liveStreamBtn: {
    "&.MuiButtonBase-root": {
      minWidth: "0px",
      verticalAlign: "unset",
      padding: "0.8px 9px 0px 2px"
    }
  },
  trackerStreamWrapper: {
    position: "relative",
    "& .MuiTabs-flexContainer": {
      justifyContent: "center"
    },
    "& .MuiButtonBase-root.Mui-selected": {
      color: theme?.palette?.secondaryText?.[100],
    },
    "& .MuiTabs-indicator": {
      backgroundColor: theme?.palette?.secondaryBG?.main,
    }
  },
  marketFilterTab: {
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
    },
    "&.MuiTab-root": {
      minHeight: "36px",
      minWidth: "64px"
    },
    "&.Mui-selected": {
      "& img": {
        filter: "invert(1)"
      },
      color: theme?.palette?.secondaryText?.[200],
      background: theme?.palette?.secondaryBG?.main,
    }
  },
  btnPrimaryOnFilter: {
    background: `${theme?.palette?.primaryBG?.[400]} !important`,
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    color: `${theme?.palette?.primaryText?.[100]} !important`,
    fontWeight: "600",
    fontSize: "0.875rem",
    minHeight: "36px",
    minWidth: "64px",
    textTransform: "capitalize",
    "&.MuiTab-root": {
      minHeight: "36px",
      minWidth: "64px",
      fontWeight: "600",
      fontSize: "0.875rem",
    },
    "&:hover": {
      background: `${theme?.palette?.secondaryBG?.main} !important`,
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      // padding: "0.3125rem 0.9375rem",
      // minHeight: "36px",
      // minWidth: "64px"
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },

  btnPrimaryActiveOnFilter: {
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    fontWeight: "600",
    fontSize: "0.875rem",
    minHeight: "36px",
    minWidth: "64px",
    textTransform: "capitalize",
    "&.MuiTab-root": {
      minHeight: "36px",
      minWidth: "64px",
      fontWeight: "600",
      fontSize: "0.875rem",
      borderRadius:"8px"
    },
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
      // minHeight: "36px",
      // minWidth: "64px"
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "auto",
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    },
    [theme.breakpoints.down("sm")]: {
      fontSize: "0.675rem",
      width: "auto",
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
    }
  },
  skeleton: {
    marginLeft: "15px",
    borderRadius: "10px",
    height: "36px",
    width: "65px"
  },
  paginationIconWrap: {
    "&.MuiButtonBase-root": {
      background: theme?.palette?.primaryBG?.[400],
      padding: "0.125rem",
      borderRadius: "2rem",
      "& .MuiSvgIcon-root": {
        color: theme?.palette?.primary2?.color
      },
      "&:hover": {
        backgroundColor: theme?.palette?.primary2?.color,
        "& .MuiSvgIcon-root": {
          color: theme?.palette?.secondaryText?.[200]
        }
      }
    }
  },
  countWrapper: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem"
  },
  extraMarketCount: {
    color: theme?.palette?.primaryText?.[100],
    border: "1px solid grey",
    height: "16px",
    display: "flex",
    padding: "10px",
    fontSize: "14px",
    minWidth: "27px",
    background: theme?.palette?.primaryBG?.[500],
    alignItems: "center",
    borderRadius: "8px",
    justifyContent: "center"
  },
  extraMarketName: {
    fontSize: "14px"
  },
  liveAwayTeam: {
    display: "flex !important",
    flexDirection: "column !important",
    alignItems: 'start !important',
    marginTop: "0.2rem",
    marginBottom: "0.5rem",
    "& img": {
      width: "37px",
      height: "37px",
      marginRight: "0.313rem",
      [theme.breakpoints.down("sm")]: {
        marginRight: "15px"
      }
    },
    "& .MuiTypography-body1": {
      fontSize: "0.900rem",
      textAlign: "end",
      overflow: "hidden",
      // maxWidth: "50%",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
      // marginLeft: "22px",
      width: "100%",
      color: '#fff',
      [theme.breakpoints.down("sm")]: {
        fontSize: "0.625rem",
        textWrap: "wrap",
        width: "70px",
        marginRight: "15px"
      }
    },
    [theme.breakpoints.down("sm")]: {
      width: "30%"
    }
  },
  resultScore: {
    justifyContent: "center",
    display: "flex"
  },
  remainingResultScore: {
    display: "flex",
    justifyContent: "center"
  },
  matchScore: {
    background: `${theme?.palette?.secondaryText?.[200]} !important`,
    "&.MuiTypography-body1": {
      color: theme?.palette?.primaryText?.[200],
      margin: "8px"
    }
  },
  liveStreamText: {
    "&.MuiTypography-body1": {
      fontWeight: "700",
      fontSize: "10px",
      lineHeight: "15px",
      paddingLeft: "5px",
      color: theme?.palette?.secondaryText?.[100],
    }
  },
  capaImageWrap: {
    display: "flex",
    justifyContent: "center"
  },
  showCards: {
    display: "flex",
    margin: "0px 0px 12px 0px",
    gap: "7px",
    [theme.breakpoints.down("sm")]: {
      margin: "0px 0px 12px 0px"
    },
    "& img": {
      width: "7px",
      height: "10px",
      marginTop: "2px"
    }
  },
  cardsData: {
    "&.MuiTypography-body1": {
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "400",
      fontSize: "10px",
      lineHeight: "15px",
      marginLeft: "0px"
    }
  },
  showCardsLeft: {
    display: "flex",
    margin: "0px 0px 16px 12px",
    [theme.breakpoints.down("sm")]: {
      marginBottom: "15px"
    },
    justifyContent: "end",
    gap: "7px",
    "& img": {
      width: "7px",
      height: "10px",
      marginTop: "2px"
    }
  },
  cardsAwayTeamData: {
    "&.MuiTypography-body1": {
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "400",
      fontSize: "10px",
      lineHeight: "15px",
      marginRight: "0px"
    }
  },
  teamLeftMobile: {
    textWrap: "wrap",
    width: "100px"
  },
  matchStats: {
    color: theme?.palette?.primaryText?.[200],
    fontWeight: "400",
    fontSize: "10px",
    lineHeight: "15px",
    marginLeft: "0px"
  },
  matchStatsAway: {
    marginRight: "6px"
  },
  statsWrapper: {
    width: "100%",
    marginTop: "10px"
  },
  copyMarketId: {
    marginTop: "15px",
    paddingBottom: "0px",
    "& .MuiSvgIcon-root": {
      width: "20px",
      height: "20px",
      "&:hover": {
        color: `${theme?.palette?.secondaryText?.[100]} !important`,
      }
    }
  },
  loader:{
    display:"flex",
    justifyContent:"center",
    "& .MuiCircularProgress-root ":{
      color:"yellow"
    }
  },
  TrakerWrap:{
    "& .MuiAccordionSummary-expandIconWrapper ":{
      position:"absolute"
    }
  }
}));
