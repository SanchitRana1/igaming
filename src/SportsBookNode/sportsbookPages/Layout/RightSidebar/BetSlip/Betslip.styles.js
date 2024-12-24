import { makeStyles } from "@mui/styles";
import { fill, transform } from "lodash";

export default makeStyles((theme) => ({
  error: {
    lineHeight: "18px",
    fontSize: "12px !important",
    color: "red",
    display: "flex !important",
    justifyContent: "center !important",
    fontWeight: "400 !important",
  },
  betslipContainer: {
    width: "20rem",
    border: "1px solid rgba(0, 0, 0, 0.35)",
    borderBottom: "0",
    borderRadius: "10px 10px 0 0",
    // marginTop:"32px !important",
    [theme.breakpoints.down("sm")]: {
      width: "100%",
      padding: "0 4px",
      border: "1px solid rgba(0, 0, 0, 0.35)",
      borderBottom: "0",
      borderRadius: "10px 10px 0 0",
      marginTop: "30px !important",
    }
  },
  betcount: {
    fontSize: "0.8rem",
    fontWeight: "700",
    textAlign: "center",
    color: theme?.palette?.secondaryText?.[100],
    width: "20px",
    height: "20px",
    background: "#170D1C",
    marginLeft: "5px",
    borderRadius: "50%"
  },
  circulerLoader: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    "& .MuiCircularProgress-root": {
      color: theme?.palette?.secondaryText?.[200]
    }
  },
  btnPrimary: {
    background: theme?.palette?.primaryBG?.[300],
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    fontWeight: "700",
    color: theme?.palette?.primaryText?.[100],
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "&.Mui-selected": {
      background: theme?.palette?.secondaryBG?.main,
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      "&:hover": {
        background: `${theme?.palette?.secondaryBG?.main} !important`,
        color: `${theme?.palette?.secondaryText?.[200]} !important`,
      }
    },
    "&.MuiTab-root": {
      "&:hover": {
        background: `${theme?.palette?.secondaryBG?.main} !important`,
        color: `${theme?.palette?.secondaryText?.[200]} !important`,
      }
    }
  },
  btnSecondary: {
    background: theme?.palette?.secondaryBG?.main,
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color: "#170D1C",
    fontWeight: "700",
    "&:hover": {
      background: theme?.palette?.primaryBG?.[300],
      color: theme?.palette?.primaryText?.[100]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  betslipHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.825rem 0.625rem",
    borderRadius: "10px 10px 0 0",
    background: "var(--lightGreen)",
    cursor: 'pointer',
    "& .MuiTypography-body1": {
      fontSize: "0.75rem",
      lineHeight: "25px",
      fontWeight: "700",
      color: "#000",
      marginLeft: "0.313rem",
      [theme.breakpoints.down("xl")]: {
        fontSize: "0.875rem"
      }
    },
    "& img": {
      width: "20px",
      height: "20px",
      marginRight: "0.313rem"
    }
  },
  betslipHeaderLeft: {
    width: '100%',
    display: "flex",
    alignItems: "center",
    marginRight: "10px",
    '& .toggle-btn': {
      padding: "0",
      "& svg": {
        fill: '#000'
      },
      "&.toggle-btn-active": {
        "& svg": {
          transform: 'scaleY(-1)'
        }
      }
    },
    '& .switch-btn': {
      marginLeft: "auto",
      '& .MuiSwitch-root': {
        width: "3.25rem",
        height: "1.5rem",
        padding: '0',
        marginLeft: "0.5rem",
        '& .MuiSwitch-switchBase': {
          width: "1.25rem",
          height: "1.25rem",
          padding: "0.75rem",
          '& .MuiSwitch-thumb': {
            width: "1rem",
            minWidth: "1rem",
            height: "1rem",
            backgroundImage: "url('https://i.ibb.co/zmP19D9/quickbet.png')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          },
          '&.Mui-checked': {
            transform: "translateX(1.75rem)",

            '& + .MuiSwitch-track': {
              background: "#000",
            }
          }
        },
        '& .MuiSwitch-track': {
          width: "3.25rem",
          height: "1.5rem",
          background: "transparent",
          border: '1px solid #000',
          borderRadius: "0.75rem",
          opacity: '1'
        }
      }
    }
  },
  betslipHeaderRight: {
    display: "flex",
    alignItems: "center",
    "& span": {
      fontSize: "0.75rem",
      lineHeight: "0.8rem",
      fontWeight: "700",
      color: "#170D1C",
      [theme.breakpoints.down("xl")]: {
        fontSize: "0.875rem"
      }
    }
  },
  betslipContentWrap: {
    padding: "0.5rem",
    overflow:"auto",
    background: "#2b2e3b",
      borderRadius: "0px 0px 10px 10px",
      maxHeight: "calc(100vh - 170px)",
      // minHeight: "220px",
    '&.betslipContentWrap_Hide': {
      display: 'none'
    },
    [theme.breakpoints.down("md")]: {
      overflow:"auto",
      // background: "#121418",
      background: "#2b2e3b",
      borderRadius: "0px 0px 10px 10px",
      maxHeight: "calc(100vh - 220px)",
      minHeight: "220px",
      paddingBottom:"5rem",
      '&.betslipContentWrap_Hide': {
        display: 'block'
      }
    },
    [theme.breakpoints.down("sm")]: {
      height: "calc(100vh - 186px)",
      background: "#121418",
      paddingBottom:"3rem",
      borderRadius: "0px 0px 10px 10px",
      borderBottom: "2px solid #ffd200",
      borderLeft: "2px solid #ffd200",
      borderRight: "2px solid #ffd200",
    }
  },

  betslipTabsWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",

    "& .MuiButton-text": {
      color: theme?.palette?.primaryText?.[100],
      fontWeight: "700",
      padding: "0.313rem 2rem"
    },
    "& .MuiButtonBase-root": {
      padding: "0.5rem 1rem",
      fontSize: "0.75rem",
      margin: "0 0.2rem",
      borderRadius: "0.313rem",
      width: "48%",
      minHeight: "auto",
      textTransform: "capitalize",
      color: theme?.palette?.primaryText?.[100],
      fontWeight: "700",
      "&:hover": {
        background: theme?.palette?.primaryBG?.[300]
      }
    },
    "& .MuiTabs-indicator": {
      display: "none"
    },
    "& .MuiTabs-root": {
      width: "100%"
    },
    "& .MuiTabs-flexContainer": {
      justifyContent: "space-between"
    }
  },
  betslipCard: {
    background: "#1a1d29",
    borderRadius: "0.625rem",
    width: "100%",
    marginRight: "4px",
    display: "flex",
    alignItems: "center",
    marginBottom: "0.313rem",
    position: "relative",
    paddingLeft: "1.875rem"
  },

  betslipCardRight: {
    background: "#212532",
    borderRadius: "0 0.625rem 0.625rem 0",
    padding: "1rem 0.625rem 0.625rem 0.625rem",
    width: "100%",
    position: "relative",
  },
  betslipMatch: {
    display: "flex",
    alignItems: "center",
    "& .MuiTypography-h6": {
      fontWeight: "700",
      fontSize: "0.85rem",
      marginBottom: "0",
      textOverflow: "ellipsis",
      maxWidth: "70%",
      whiteSpace: "nowrap",
      overflow: "hidden",
      [theme.breakpoints.down("lg")]: {
        fontSize: "0.775rem",
        maxWidth: "70%"
      },
    },
    "& img": {
      marginRight: "0.313rem",
      width: "20px",
      height: "20px",
      maxHeight: "20px",
      maxWidth: "20px"
    }
  },
  betslipArrow: {
    margin: "0 0.313rem"
  },
  betslipScore: {
    display: "flex",
    alignItems: "center",
    marginBottom: "0.2rem",
    "& .MuiTypography-h6": {
      fontWeight: "700",
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200]
      // fontWeight: "600"
    },
    "& .MuiTypography-body1": {
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200],
      textOverflow: "ellipsis",
      maxWidth: "110px",
      whiteSpace: "nowrap",
      overflow: "hidden",
      fontWeight: "600",
      [theme.breakpoints.down("lg")]: {
        maxWidth: "100px"
      },
      [theme.breakpoints.down("lg")]: {
        maxWidth: "160px"
      }
    }
  },
  betslipTeams: {
    textTransform: "capitalize",
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    "& .MuiTypography-body1": {
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200],
      overflowX: "hidden",
      textOverflow: "ellipsis",
      maxWidth: "88px",
      whiteSpace: "nowrap"
    },
    "& span": {
      fontSize: "0.85rem",
      color: theme?.palette?.primaryText?.[100],
      padding: "0 0.313rem"
    }
  },
  betslipMarketTeam: {
    overflowX: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "90px"
  },
  betslipMarket: {
    display: "flex",
    "& .MuiTypography-body1": {
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "600"
    },
    "& .MuiGrid-root": {
      paddingTop: "0.13rem"
    },
    "& span": {
      color: theme?.palette?.primaryText?.[200],
      fontSize: "0.625rem",
      fontWeight: "700"
    }
  },

  betslipMarketScore: {
    marginTop: "0.313rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    "& .MuiTypography-body1": {
      fontSize: "0.775rem",
      color: theme?.palette?.primaryText?.[100],
      fontWeight: "700",

      "& span": {
        display: "block",
        fontWeight: "700",
        color: theme?.palette?.primaryText?.[100],
        fontSize: "0.775rem"
      }
    }
  },
  betslipClose: {
    cursor: "pointer",
    position: "absolute",
    top: "40%",
    left: "14px",
    transform: "translate(-50%)",
    "& img": {
      filter: "grayscale(1) invert(1)",
    }
  },
  betslipBottomInput: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    position: "relative",
    marginTop: "0.5rem",
    marginBottom: "0.25rem",
    "& .MuiInputBase-root": {
      fontWeight: "700",
      color: theme?.palette?.primaryText?.[100],
      background: "#170D1C",
      height: "1.6rem",
      width: "6rem",
      borderRadius: "0.313rem",
      "& .MuiInputBase-input": {
        padding: "0 0.323rem"
      }
    },
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none"
    },
    "& .MuiTypography-body1": {
      background: theme?.palette?.secondaryBG?.main,
      borderRadius: "0.313rem",
      padding: "0.5rem 0.625rem",
      margin: "0 0.2rem",
      cursor: "pointer",
      lineHeight: "1",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "32px"
    }
  },
  betTotal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    "& .MuiTypography-body1": {
      fontSize: "0.75rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "600",
      lineHeight: "15px"
    }
  },
  betWin: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "0.25rem",
    "& .MuiTypography-body1": {
      fontSize: "0.75rem",
      color: theme?.palette?.primaryText?.[100],
      fontWeight: "600",
      lineHeight: "16.5px"
    }
  },
  removeBetsWrap: {
    padding: "0 0.625rem",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    justifyContent: "center",
    "& .MuiTypography-body1,": {
      fontSize: "0.625rem",
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      fontWeight: "600",
      //     "&:hover": {
      //  color: `${theme?.palette?.secondaryText?.[200]} !important`,
      //   background:theme?.palette?.secondaryBG?.main,
      // },
    },
    "& .MuiButtonBase-root": {
      background: theme?.palette?.secondaryBG?.main,
      "&:hover": {
        background: theme?.palette?.secondaryBG?.main,
      }
    },
    "& img": {
      width: "15px",
      marginRight: "0.313rem"
    }
  },
  betUser: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "& .MuiTypography-body1": {
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "600"
    },
    "& img": {
      marginRight: "0.313rem",
      width: "21px",
      height: "21px"
    }
  },
  betPlaceBtn: {
    margin: "0.625rem 0",
    "& .MuiButtonBase-root": {
      width: "100%",
      fontSize: "16px",
      textTransform: "none",
      alignItems: "center",
      lineHeight: "24px",
      fontWeight: "700",
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      background: `${theme?.palette?.secondaryBG?.main} !important`,
      "&:hover": {
        color: `${theme?.palette?.secondaryText?.[200]} !important`,
        background: theme?.palette?.secondaryBG?.main,
      },
    }
  },
  betUserSection: {
    "& .MuiTypography-body1": {
      color: "#ff0000",
      fontSize: "0.75rem",
      textAlign: "center",
    },
    [theme.breakpoints.down("sm")]: {
      marginBottom: "0"
    }
  },
  emptyBetWrap: {
    gap: "1rem",
    "& img": {
      width: "100px",
      margin: "20px auto",
      "& .MuiTypography-body1": {
        fontSize: "0.625rem",
        color: theme?.palette?.primaryText?.[100],
        fontWeight: "600",
        textAlign: "center"
      }
    }
  },
  cursorPointer: {
    cursor: "pointer"
  },
  quickModal: {
    "& .MuiPaper-root": {
      maxWidth: "400px",
      backgroundColor: "#230E2F",
      borderRadius: "0.625rem",
      "& .MuiDialogContent-root": {
        background: "transparent",
        padding: "0.625rem"
      }
    },
    "& .MuiTypography-body1": {
      fontSize: "0.75rem",
      fontWeight: "600",
      textAlign: "center",
      padding: "0.625rem 0"
    }
  },
  quickModalLogo: {
    textAlign: "center",
    margin: "0.313rem",
    "& img": {
      width: "100px",
      margin: "0 auto"
    }
  },
  quickModalBtn: {
    textAlign: "center",
    padding: "0.313rem",
    display: "flex",
    justifyContent: "center",
    "& .MuiButtonBase-root": {
      margin: "0 0.313rem",
      textTransform: "capitalize",
      fontSize: "0.75rem",
      [theme.breakpoints.down("sm")]: {
        fontSize: "0.55rem"
      }
    }
  },
  sportImages: {
    height: "14px",
    width: "14px"
  },
  betSlipTopBets: {
    color: theme?.palette?.primaryText?.[200],
    textAlign: "left !important",
    fontSize: "0.875rem !important",
    fontWeight: "700 !important",
  },
  betSlipPossibleWin: {
    color: theme?.palette?.primaryText?.[200],
    fontSize: "0.875rem !important",
    fontWeight: "700 !important"
  },
  betslipErrorImg: {
    verticalAlign: "-6px"
  },
  multiBetWrap: {
    maxHeight: "calc(100dvh - 25rem) !important",
    // overflowY: "auto",
    "& ul":{
      overflowY:"auto",
      overflowX:"hidden",
      height:"auto",
      // maxHeight:"500px"
      maxHeight: "calc(100vh - 400px)",
    }
  },
  singleComboBtn: {
    background: "#230E2F",
    borderRadius: "0.625rem",
    padding: "0.3125rem 0.9375rem",
    fontWeight: "700",
    color: theme?.palette?.primaryText?.[100],
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "&.Mui-selected": {
      background: theme?.palette?.secondaryBG?.main,
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      "&:hover": {
        background: theme?.palette?.secondaryBG?.main,
        color: `${theme?.palette?.secondaryText?.[200]} !important`,
      }
    },
    "&.MuiTab-root": {
      "&:hover": {
        background: theme?.palette?.secondaryBG?.main,
        color: `${theme?.palette?.secondaryText?.[200]} !important`,
      }
    }
  },
  oddConditionWrapper: {
    [theme.breakpoints.down("sm")]: {
      borderLeft: "2px solid #ffd200",
      borderRight: "2px solid #ffd200"

    },

    "& .MuiAccordionSummary-expandIconWrapper": {
      position: "relative",
      right: "54px",
      bottom: "2px",
      [theme.breakpoints.down("sm")]: {
        right: "22%",
        bottom: "2px"
      },
    },
    "& .MuiAccordionSummary-content": {
      justifyContent: "center"
    },
    "& .MuiAccordionDetails-root": {
      justifyContent: " center",
      alignItems: "center",
      display: "grid",
      textAlign: "center",
    },
    "& .MuiAccordionSummary-root": {
      background: theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",

      [theme.breakpoints.down("md")]: {
        display: "flex",
      },
      "& .MuiTypography-body1": {
        fontSize: "0.675rem",
        [theme.breakpoints.up("sm")]: {
          marginLeft: "28px"
        },
        [theme.breakpoints.down("sm")]: {
          marginLeft: "28px"
        },
      },
      "& .MuiSvgIcon-root": {
        transform: "rotate(0deg)",
        color: "#000",
      }
    },
    "& .MuiAccordionDetails": {
      justifyContent: " center",
      alignItems: "center",
      display: "grid",
      textAlign: "center",
    },

    "& .MuiTypography-root": {
      fontWeight: "500",
      fontSize: "12px",
      margin: "0px 5px 5px 5px",
      border: "2px solid var(--lightGreen)",
      borderRadius: "14px",
      width: "239px",
      padding: "2px",
      cursor: "pointer",
      textAlign: "center",
      // marginLeft:"25px",
      [theme.breakpoints.up("sm")]: {
        marginLeft: "5px"
      },
    }
  },
  selectedOdd: {
    background: "var(--lightGreen)",
    color: "#000",
    fontWeight: "700 !important"
  },
  emptyBetslip: {
    "& .MuiTypography-root": {
      fontSize: "12px",
      textAlign: "center",
      color: "#fff",
      fontWeight: "500"
    },
    "& img": {
      width: "20px",
      height: "20px"
    }
  },
  bettingNow: {
    fontWeight: "500"
  },
  betSlipContainer: {
    // display:"flex"
  },
  timerContainer: {
    border: "2px solid #212529fa !important",
    padding: "0px 5px",
    borderRadius: "50% ! important",
    color: "black",
    fontWeight: "500",
    fontSize:"0.765rem",
    marginLeft:"5px"
  },
  SecondsText:{
    fontSize:"19px !important",
    fontWeight:"500 !important"
  }
}));
