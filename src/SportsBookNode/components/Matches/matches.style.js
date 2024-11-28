import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  mybetfilterContainer: {
    rowGap: "1rem",

    flexWrap: "nowrap",
    [theme.breakpoints.down(1300)]: {
      flexWrap: "wrap"
    },
    marginBottom: "1rem"
  },
  dataContainer: {
    display: "flex",
    maxWidth: "100%",
    columnGap: "0.5rem",
    [theme.breakpoints.up(1300)]: {
      maxWidth: "100%"
    },
    "& .MuiTabScrollButton-root.Mui-disabled": {
      display: "none"
    }
  },
  datefilterContainer: {
    rowGap: "0.5rem",
    justifyContent: "flex-start",
    alignItems: "center",
    "& .datePickers": {
      width: "max-content",
      gap: "1rem"
    },
    "& .MuiFormControl-root": {
      // width: "100%"
    },
    "& .MuiInputBase-root": {
      borderRadius: "0.625rem",
      background: theme?.palette?.primaryBG?.[400],
      // padding: "0",
      height: "auto",
      "& .MuiInputBase-input": {
        padding: "0.625rem 0.625rem 0.625rem 0.625rem"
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

  btnPrimaryDate: {
    maxHeight: "40px !important",
    minHeight: "40px !important",
    background: `${theme?.palette?.primaryBG?.[400]} !important`,
    borderRadius: "0.625rem !important",
    color: `${theme?.palette?.primaryText?.[100]} !important`,
    fontWeight: "700 !important",
    margin: "0 3px !important",
    whiteSpace: "nowrap !important",
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  calendarLeft: {
    overflowX: "auto",
    whiteSpace: "nowrap",
    marginRight: "10px",
    [theme.breakpoints.down("md")]: {
      marginRight: "0"
    }
  },
  calendarRight: {
    display: "flex",
    [theme.breakpoints.down("md")]: {
      marginTop: "0.625rem",
      overflowX: "auto",
      overflowY: "hidden"
    }
  },
  btnPrimaryActiveDate: {
    maxHeight: "40px !important",
    minHeight: "40px !important",
    borderRadius: "0.625rem !important",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    fontWeight: "700 !important",
    margin: "0 3px !important",
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    whiteSpace: "nowrap",
    "&:hover": {
      background: `${theme?.palette?.secondaryBG?.main} !important`,
      color: `${theme?.palette?.secondaryText?.[200]} !important`
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      color: `${theme?.palette?.secondaryText?.[200]} !important`
    }
  },
  sportsAccordianHeadingDate: {
    display: "flex",
    alignItems: "center",
    marginTop: "0.625rem",
    "& img": {
      marginRight: "0.625rem",
      width: "1.375rem"
    },
    "& .MuiTypography-body1": {
      fontWeight: "700"
    }
  },

  btnSecondaryDate: {
    width: "97%",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color: theme?.palette?.secondaryText?.[200],
    fontWeight: "700",
    "&:hover": {
      background: theme?.palette?.primaryBG?.[400],
      color: theme?.palette?.primaryText?.[100]
    },
    [theme.breakpoints.down("lg")]: {
      fontSize: "0.675rem",
      maxWidth: "100%"
    }
  },
  customDatepicker: {
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    "& .MuiInputBase-input": {
      fontSize: "14px",
      padding: "9px 10px",
      width: "94px",
      fontWeight: "600",
      [theme.breakpoints.down("md")]: {
        width: "60px",
        fontWeight: "600"
      }
    },

    "& .MuiOutlinedInput-notchedOutline": {
      border: "none"
    },
    "& .MuiFormLabel-root": {
      top: "-5px",
      fontSize: "12px",
      textOverflow: "clip",
      overflow: "unset"
    },
    "& .MuiInputAdornment-root": {
      "& .MuiButtonBase-root": {
        marginRight: "0px"
      }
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
      paddingRight: "8px"
    },
    "& p": {
      whiteSpace: "nowrap",
      margin: "0px",
      fontWeight: "600",
      fontSize: "12px"
    },
    "& input::placeholder": {
      color: `${theme?.palette?.primaryText?.[100]}`,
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
  noGamesMsgWrap: {
    width: "100%",
    textAlign: "center",
    margin: "0.625rem 0",
    "& h1": {
      fontSize: "1rem",
      fontWeight: "500",
      width: "100%",
      color: "#fff"
    },
    "& .MuiPagination-ul": {
      justifyContent: "center",
      flexWrap: "nowrap"
    }
  },
  hideSportsAccordian: {
    display: "none"
  },
  sportsAccordian: {
    "& .MuiAccordion-root": {
      background: "transparent",
      boxShadow: "none",
      position: "relative",
      justifyContent: "flex-start"
    },

    "& .MuiAccordionSummary-content": {
      margin: "0",
      minHeight: "40px"
    },
    "& > .MuiTypography-body1": {
      fontWeight: "700",
      marginLeft: "0.625rem"
    },
    "& .MuiSvgIcon-root": {
      // color: theme?.palette?.secondaryText?.[100],
      width: "20px",
      height: "20px"
    },
    "& .MuiAccordionSummary-root": {
      justifyContent: "flex-start",
      padding: "0 !important",
      borderRadius: "10px",
      margin: "10px 0 10px 0",
      minHeight: "40px",
      [theme.breakpoints.down("md")]: {
        padding: "0"
      },
      "& .MuiAccordionSummary-content": {
        display: "contents",
        [theme.breakpoints.down("md")]: {
          margin: "0"
        }
      },
      "& .MuiTypography-root": {
        fontSize: "20px",
        marginRight: "6px",
        [theme.breakpoints.down("md")]: {
          fontSize: "0.875rem"
        }
      }
    },
    "& .MuiAccordionDetails-root": {
      [theme.breakpoints.down("xl")]: {
        padding: "8px 0px 5px"
      },
      [theme.breakpoints.down("md")]: {
        padding: "0"
      }
    },
    "& .MuiButtonBase-root": {
      position: "relative",
      minHeight: "0px",
      borderRadius:"4px"
    }
  },
  sportsAccordianHeading: {
    display: "flex",
    alignItems: "center",
    "& img": {
      marginRight: "0.625rem",
      width: "1.375rem",
      height: "1.375rem"
    },
    "& .MuiTypography-body1": {
      fontWeight: "700"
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
          color: theme?.palette?.secondaryText?.[200]
        }
      }
    }
  },

}));
