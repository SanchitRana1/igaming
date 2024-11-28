import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  typeContainer: {
    display: "flex",
    marginRight: "10px",
    color: theme?.palette?.primaryText?.[100]
  },
  datefilterContainer: {
    rowGap: "0.5rem",
    gap: '15px',
    justifyContent: "flex-start",
    alignItems: "center",
    "& .datePickers": {
      width: "max-content",
      gap: "1rem"
    },
    "& .MuiFormControl-root": {
      // width: "100%"
    },
    "& .MuiSvgIcon-root": {
      color: theme?.palette?.secondaryText?.[100],
      width: "20px",
      height: "20px"
    },
    "& .MuiInputBase-root": {
      borderRadius: "0.625rem",
      background: theme?.palette?.primaryBG?.[400],
      // padding: "0",
      height: "auto",
      "& .MuiInputBase-input": {
        padding: "0.625rem 0.625rem 0.625rem 0.625rem",
      },
      "& .MuiInputAdornment-root": {
        "& .MuiButtonBase-root": {
          marginRight: "0px"
        }
      }
    },
    [theme.breakpoints.down(1300)]: {
      justifyContent: "flex-start",
      marginBottom: "1rem"
    },
    [theme.breakpoints.down("lg")]: {
      justifyContent: "flex-start",
      alignItems: "center",
      columnGap: "0rem"
    }
  },
  sportFilter: {
    flexGrow: "1 !important",
    maxHeight: "40px !important",
    minHeight: "40px !important",
    borderRadius: "0.625rem !important",
    padding: "0.5rem 0.9375rem !important",
    background: `${theme?.palette?.primaryBG?.[400]} !important`,
    color: `${theme?.palette?.primaryText?.[100]} !important`,
    "&:hover": {
      background: `${theme?.palette?.secondaryBG?.main} !important`,
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      "& img": {
        filter: "invert(1)"
      }
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "& span": {
      textWrap: "nowrap",
      marginLeft: "10px",
      textTransform: "capitalize",
      maxWidth: "50%",
      textOverflow: "ellipsis",
      overflow: "hidden"
    },
    "& img": {
      width: "25px",
      maxHeight: "25px"
    },
    [theme.breakpoints.down("sm")]: {
      maxWidth: "48%",
      minWidth: "48%",
      marginLeft: "2%"
    }
  },
  tournamentSelect: {
    [theme.breakpoints.down("lg")]: {
      flexGrow: "1",
      minWidth: "100%",
      marginTop: "1rem"
    },
    [theme.breakpoints.down("sm")]: {
      minWidth: "98%"
    }
  },
  mybetfilterContainer: {
    rowGap: "1rem !important",
    columnGap: "0.5rem !important",
    flexWrap: "nowrap !important",
    [theme.breakpoints.down(1800)]: {
      flexWrap: "wrap !important"
    },
    marginBottom: "1rem !important"
  },
  dataContainer: {
    display: "flex",
    maxWidth: "100%",
    columnGap: "0.5rem",
    position: "relative",
    [theme.breakpoints.up(1800)]: {
      maxWidth: "50%"
    },
    [theme.breakpoints.up("lg")]: {
      flexGrow: "1"
    },
    [theme.breakpoints.down("lg")]: {
      minWidth: "100%",
      maxWidth: "100%",
      flexWrap: "wrap"
    },
    [theme.breakpoints.down("sm")]: {
      columnGap: "0rem"
    }
  },
  // datefilterContainer: {
  //   flexWrap: "nowrap !important",
  //   gap: "0.5rem !important",
  //   justifyContent: "flex-start !important",
  //   alignItems: "center !important",
  //   "& .MuiOutlinedInput-root": {
  //     background: "#2b2e3b",
  //     border: "none",
  //     borderRadius: ".625rem",
  //     "& .MuiInputBase-input ": {
  //       height: ".5em !important"
  //     }
  //   },
  //   [theme.breakpoints.down(1800)]: {
  //     justifyContent: "flex-start !important",
  //     marginBottom: "1rem !important"
  //   },
  //   [theme.breakpoints.down("lg")]: {
  //     justifyContent: "flex-start !important",
  //     alignItems: "center !important",
  //     columnGap: "0rem !important",
  //     flexWrap: "wrap !important"
  //   }
  // },
  btnSecondaryDate: {
    width: "100% !important",
    background: `${theme?.palette?.primaryBG?.[300]} !important`,
    borderRadius: "0.625rem !important",
    padding: "0.5rem 0.9375rem !important",
    color: `${theme?.palette?.primaryText?.[100]} !important`,
    fontWeight: "700 !important",
    // margin: "0 3px !important",
    "&:hover": {
      background: theme?.palette?.primaryBG?.[400],
      color: theme?.palette?.primaryText?.[100]
    },
    [theme.breakpoints.down("lg")]: {
      fontSize: "12px !important",
      maxWidth: "48% !important",
      // margin: "0 3px !important"
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: "14px !important",
      maxWidth: "200px !important",
      height: "40px !important"
    }
  },

  datewrap: {
    display: "flex",
    background: theme?.palette?.primaryBG?.[400],
    alignItems: "center",
    padding: "2px 5px",
    margin: "0 3px",
    borderRadius: "8px",
    "& .MuiOutlinedInput-input": {
      padding: "7px",
      paddingRight: "8px",
      "&::placeholder": {
        color: "white"
      },
    },
    "& p": {
      whiteSpace: "nowrap",
      margin: "0px",
      fontWeight: "600",
      fontSize: "12px"
    },
    "& input::placeholder": {
      color: `white !important`,
      fontWeight: "600",
      opacity: "1 !important",
      width: "200px"
    },
    "& .MuiInputBase-root": {
      fontSize: "14px"
    },
    "& .MuiIconButton-root": {
      padding: "0px",
      paddingRight: "8px"
    },
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none"
    }
  },
  // datewrap: {
  //   display: "flex",
  //   background: theme?.palette?.primaryBG?.[400],
  //   alignItems: "center",
  //   padding: "2px 5px",
  //   margin: "0 3px",
  //   borderRadius: "8px",
  //   "& .MuiOutlinedInput-input": {
  //     padding: "10px 14px"
  //   },
  //   "& p": {
  //     whiteSpace: "nowrap",
  //     margin: "0px",
  //     fontWeight: "600",
  //     fontSize: "12px"
  //   },
  //   "& input::placeholder": {
  //     color: `${theme?.palette?.primaryText?.[100]} !important`,
  //     fontWeight: "600",
  //     opacity: "1 !important",
  //     width: "200px"
  //   },
  //   "& .MuiIconButton-root": {
  //     padding: "0px",
  //     paddingRight: "8px"
  //   },
  //   "& .MuiOutlinedInput-notchedOutline": {
  //     border: "none"
  //   },
  //   [theme.breakpoints.down("lg")]: {
  //     maxWidth: "48%"
  //   }
  // },
  categoryLoader: {
    margin: "40px",
    color: theme?.palette?.primary2?.color
  },
  resultPageWrap: {
    padding: "0.625rem 0"
  },
  sportsAccordianHeading: {
    display: "flex",
    alignItems: "center",
    padding: "0.625rem 0.313rem",
    color: theme?.palette?.primaryText?.[100],
    "& img": {
      marginRight: "0.625rem",
      width: "1.375rem"
    },
    "& .MuiTypography-body1": {
      fontWeight: "700"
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

    "& .MuiAccordionSummary-content": {
      flexGrow: "0",
      margin: "0"
    },
    "&  .MuiTypography-body1": {
      fontWeight: "700"
    },
    "& .MuiSvgIcon-root": {
      color: theme?.palette?.secondaryText?.[100],
    },
    "& .MuiAccordionSummary-root": {
      justifyContent: "flex-start",
      background: "transparent",
      borderRadius: "10px",
      margin: "25px 0 10px 0",
      padding: "0",
      minHeight: "40px",
      display: "none",
      "& .MuiAccordionSummary-content": {
        [theme.breakpoints.down("md")]: {
          margin: "0"
        }
      }
    },
    "& .MuiAccordionDetails-root": {
      padding: "0"
    },
    "& .MuiPagination-ul": {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "1rem"
    }
  },
  btnPrimary: {
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color: theme?.palette?.primaryText?.[100],
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  countryListItem: {
    maxHeight: "400px"
  },
  teamName: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.313rem",
    padding: "0 0.625rem",
    minHeight: "28px",
    maxHeight: "28px",
    height: "28px"
  },
  teamLeft: {
    display: "flex",
    alignItems: "center",
    "& img": {
      marginRight: "0.625rem",
      width: "1.25rem"
    },
    "& .MuiTypography-root": {
      fontWeight: "700",
      fontSize: "14px",
      maxWidth: "18rem",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      [theme.breakpoints.down("md")]: {
        maxWidth: "8rem"
      }
    }
  },
  resultScoreWrap: {
    display: "flex",
    maxWidth: "50%",
    overflowX: "auto",
    whiteSpace: "nowrap"
  },
  sportsMarketWrap: {
    "& span": {
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "700",
      marginLeft: "0.625rem"
    }
  },
  sportsOddsWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    "& .MuiButton-root": {
      cursor: 'unset',
      background: theme?.palette?.primaryBG?.[300],
      fontSize: "12px",
      padding: "0.5rem 0.475rem",
      fontWeight: "700",
      width: "100%",
      margin: "0  0.113rem",
      transition: "none",
      color: "#fff",
      borderRadius: "0.625rem",
      "& .MuiTypography-body1": {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        fontSize: "12px",
        textTransform: "capitalize"
      },
      "&:first-child": {
        marginLeft: "0.625rem"
      },
      "&:hover": {
        // color: theme?.palette?.primaryBG?.[700],
        background: theme?.palette?.primaryBG?.[300],
        boxShadow: 'none'
      }
    }
  },

  btnSuccess: {
    background: `${theme?.palette?.resultHighlightOutcome} !important`,
    borderRadius: "0.625rem !important",
    padding: "0.5rem 0.9375rem !important",
    color: `${theme?.palette?.secondaryText?.[150]} !important`,
    
    "&:hover": {
      color: `${theme?.palette?.secondaryText?.[150]} !important`
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },

  teamScore: {
    width: "32px",
    background: theme?.palette?.primaryBG?.[300],
    borderRadius: "0.625rem",
    padding: "0.313rem 0.625rem",
    marginLeft: "0.313rem",
    minWidth: "28px",
    textAlign: "center",
    "& .MuiTypography-root": {
      fontSize: "0.75rem",
      fontWeight: "700"
    }
  },
  teamScoreFinal: {
    color: theme?.palette?.secondaryText?.[100],
  },
  teamScorePresent: {
    color: theme?.palette?.primaryText?.[200]
  },
  sportsCardWrapResult: {
    backgroundColor: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    paddingBottom: "0.625rem",
    paddingTop: "0.625rem",
    marginBottom: "0.625rem",
    height: "100%"
  },
  sportsCardHeader: {
    display: "flex",
    alignItems: "center",
    marginBottom: "0.225rem",
    padding: "0 0.625rem",
    "& .MuiTypography-root": {
      color: theme?.palette?.primaryText?.[200],
      fontSize: "12px",
      marginLeft: "0",
      maxWidth: "7.5rem",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      [theme.breakpoints.down("lg")]: {
        maxWidth: "5rem"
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
  resultDateTime: {
    display: "flex",
    alignItems: "center",
    paddingLeft: "0.625rem",
    marginBottom: "0.625rem",
    justifyContent: "space-between",
    height: "28px",
    "& .MuiTypography-body1": {
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "700",
      fontSize: "0.75rem"
    }
  },
  paginationIconWrap: {
    "&.MuiButtonBase-root": {
      background: theme?.palette?.primaryBG?.[400],
      padding: "0.125rem",
      "& .MuiSvgIcon-root": {
        color: theme?.palette?.primary2?.color
      },
      "&:hover": {
        backgroundColor: theme?.palette?.primary2?.color,
        "& .MuiSvgIcon-root": {
          color: theme?.palette?.secondaryText?.[200],
        }
      }
    }
  }
}));
