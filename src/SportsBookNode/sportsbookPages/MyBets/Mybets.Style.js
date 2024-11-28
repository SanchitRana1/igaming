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
  betDetailsContainer: {
    overflow: "auto",
    maxHeight: "15rem",
    backgroundColor:theme?.palette?.primaryBG?.[600]
  },
  dataContainer: {
    display: "flex",
    maxWidth: "100% !important",
    columnGap: "0.5rem",
    [theme.breakpoints.up(1300)]: {
      maxWidth: "50% !important"
    },
    "& .MuiTabs-flexContainer":{
      // flexWrap: "wrap",
      // gap:"5px"
    },
    "& .MuiTabScrollButton-root.Mui-disabled": {
      display: "none"     
    },
    "& .MuiTabs-scrollButtons": {
    color:theme?.palette?.primaryText?.[100],
    marginBottom:"8px"
    }
  },
  datefilterContainer: {
    rowGap: "0.5rem",
    justifyContent: "flex-start",
    alignItems: "center",
    "& .datePickers":{
      width:"max-content",
      gap:"1rem"
    },
    "& .MuiFormControl-root": {
      // width: "100%"
    },
    "& .MuiInputBase-root": {
      borderRadius: "0.625rem",
      background:  theme?.palette?.primaryBG?.[400],
      // padding: "0",
      height: "auto",
      "& .MuiInputBase-input": {
        padding: "0.625rem 0.625rem 0.625rem 0.625rem"
      },
      "& .MuiInputAdornment-root":{
        "& .MuiButtonBase-root":{
          marginRight:"0px"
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
      background:theme?.palette?.secondaryBG?.main,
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
    background:`${theme?.palette?.secondaryBG?.main} !important`,
    fontWeight: "700 !important",
    margin: "0 3px !important",
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    whiteSpace: "nowrap",
    "&:hover": {
      background:`${theme?.palette?.secondaryBG?.main} !important` ,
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
    width: "97% !important",
    background:`${theme?.palette?.secondaryBG?.main} !important`,
    borderRadius: "0.625rem !important",
    padding: "0.5rem 0.9375rem !important",
    color:`${theme?.palette?.secondaryText?.[200]} !important`,
    fontWeight: "700 !important",
    "&:hover": {
      background: theme?.palette?.primaryBG?.[400],
      color: theme?.palette?.primaryText?.[100]
    },
    [theme.breakpoints.down("lg")]: {
      fontSize: "0.675rem !important",
      maxWidth: "100% !important"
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
  sportsAccordianFilterWrap: {
    rowGap: "1rem",
    padding: "0.625rem 0",
    "&  .MuiButtonBase-root": {
      marginRight: "0.313rem",
      fontSize: "0.775rem",
      fontWeight: "600",
      textTransform: "capitalize",
      [theme.breakpoints.down("md")]: {
        fontSize: "0.675rem",
        paddingLeft: "0.625rem"
      },
      "& img": {
        marginRight: "0.625rem",
        width: "1.25rem"
      },
      "&:hover": {
        "& img": {
          filter: "invert(1)"
        }
      }
    },
    [theme.breakpoints.down("md")]: {
      overflowX: "auto",
      whiteSpace: "nowrap",
      marginBottom: "0.625rem"
    },
    "& .MuiTabScrollButton-root": {
      marginRight: "6px !important"
    }
  },
  sportsCardWrap: {
    backgroundColor: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    paddingBottom: "0.625rem",
    paddingTop: "0.312rem",
    marginBottom: "0.625rem",
    height: "100%"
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
      color:  `${theme?.palette?.primaryText?.[100]} !important`,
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
  filterButton: {
    [theme.breakpoints.down(1400)]: {
      flexDirection: "column",
      gap: "10px",
      marginBottom: "10px"
    }
  },

  circulerLoader: {
    margin: "auto",
    color: theme?.palette?.primary2?.color
  },
  btnPrimary: {
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color: theme?.palette?.primaryText?.[100],
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    "&:active": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "100%"
    }
  },
  btnPrimaryActive: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background:theme?.palette?.secondaryBG?.main,
    color: theme?.palette?.secondaryText?.[200],
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "100%",
      color:`${ theme?.palette?.secondaryText?.[200]} !important`
    }
  },
  btnPrimaryActiveOnFilter: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background:theme?.palette?.secondaryBG?.main,
    color: theme?.palette?.secondaryText?.[200],
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "auto",
      color: `${ theme?.palette?.secondaryText?.[200]} !important`
    },
    [theme.breakpoints.down("sm")]: {
      fontSize: "0.675rem",
      width: "100%",
      color: `${ theme?.palette?.secondaryText?.[200]} !important`
    }
  },
  btnPrimarycashout: {
    background: "#ffd200 !important",
    borderRadius: "0.625rem !important",
    padding: "0.5rem 0.9375rem !important",
    color: "#000 !important",
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.primary?.[300]
    },
    "&:active": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.primary?.[300]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "100%"
    }
  },
  btnSuccess: {
    background: theme?.palette?.secondary?.[300],
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color:theme?.palette?.secondaryText?.[200],
    fontWeight: "700",
    lineHeight: "0.875rem",
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "100%"
    }
  },
  btnDanger: {
    background:theme?.palette?.seconday?.[100],
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color:theme?.palette?.secondaryText?.[200],
    fontWeight: "700",
    lineHeight: "0.875rem",
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "100%"
    }
  },
  btnInfo: {
    background: "#00FFFF",
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color:theme?.palette?.secondaryText?.[200],
    fontWeight: "700",
    lineHeight: "0.875rem",
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "100%"
    }
  },
  btnGray: {
    background: "#ABABAB",
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color:theme?.palette?.secondaryText?.[200],
    fontWeight: "700",
    lineHeight: "0.875rem",
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem",
      width: "100%"
    }
  },
  btnSecondary: {
    background: theme?.palette?.secondaryBG?.main,
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color:theme?.palette?.secondaryText?.[200],

    "&:hover": {
      background: theme?.palette?.primaryBG?.[400],
      color: theme?.palette?.primaryText?.[100]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  sportsAccordianHeading: {
    display: "flex",
    alignItems: "center",
    padding: "1rem 0.313rem",
    "& p":{
      color:"#fff",
    },
    "& img": {
      marginRight: "0.625rem",
      width: "1.375rem"
    },
    "& .MuiTypography-body1": {
      fontWeight: "700"
    }
  },
  resultFilterWrap: {
    display: "flex",
    overflowX: "auto",
    whiteSpace: "nowrap",
    padding: "0.625rem 0",
    [theme.breakpoints.down("xl")]: {
      whiteSpace: "nowrap",
      overflowX: "auto"
    },
    [theme.breakpoints.down("md")]: {
      flexDirection: "column"
    },
    "& .MuiButton-root": {
      fontWeight: "700",
      textTransform: "capitalize",
      marginRight: "0.313rem",
      "& img": {
        marginRight: "0.313rem"
      },
      "& .MuiSvgIcon-root": {
        color: "#ffd200"
      },
      "&:hover": {
        background:theme?.palette?.secondaryBG?.main,
        color:theme?.palette?.secondaryText?.[200],
        "& .MuiSvgIcon-root": {
          color:theme?.palette?.secondaryText?.[200],
        }
      }
    },
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none"
    },
    "& .MuiTextField-root": {
      background: theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      marginRight: "0.313rem",
      [theme.breakpoints.down("md")]: {
        width: "100%",
        minWidth: "100px"
      }
    },
    "& .MuiInputBase-input": {
      fontSize: "0.875rem",
      padding: "0.625rem 0 0.625rem 0.625rem",
      width: "100px",
      [theme.breakpoints.down("md")]: {
        width: "100%"
      }
    },
    "& .MuiPickersDay-root": {
      // backgroundColor: `${theme?.palette?.primaryBG?.[400]} !important`
      // backgroundColor:"red"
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
            color: "#ffd200"
          }
        }
      }
    }
  },
  myBetstableWrap: {
    "& .MuiTable-root": {
      backgroundColor: theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      "& .MuiTableRow-root": {
        "&:last-child": {
          "& .MuiTableCell-root": {
            border: "none"
          }
        }
      },
      "& .MuiTableCell-head": {
        "& .MuiTableCell-head": {
          backgroundColor:theme?.palette?.secondaryText?.[200],
        }
      }
    },
    "& .MuiTableRow-head": {
      backgroundColor: "#17091f"
    },
    "& .MuiPaper-root": {
      backgroundColor: "transparent"
    },
    "& .MuiTableBody-root": {
      cursor: "pointer"
    }
  },

  myBetsAccordian: {
    position: "relative",
    "& .MuiPaper-root": {
      backgroundColor:theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      marginBottom: "0.625rem",
      marginTop: "0",
      [theme.breakpoints.down("md")]: {}
    },
    "& .MuiButtonBase-root": {
      [theme.breakpoints.down("md")]: {
        minHeight: "35px"
      }
    },
    "& .MuiAccordionDetails-root": {
      "& .MuiAccordionDetails-root": {
        boxShadow: "none"
      }
    },
    "& .MuiSvgIcon-root": {
      color:theme?.palette?.btnPrimary,
      [theme.breakpoints.down("md")]: {
        marginLeft: "0"
      }
    },
    "& .MuiAccordion-root": {
      "&:before": {
        display: "none"
      }
    },
    "& .MuiAccordionSummary-content": {
      [theme.breakpoints.down("md")]: {
        flex: "unset"
      },
      "&.Mui-expanded": {
        margin: "12px 0"
      }
    },
    "& .accordion-content": {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "5px",
      [theme.breakpoints.down(1199)]: {
        marginTop: "8px"
      },
      "& .myBetLabel": {
        fontSize: "12px",
        fontWeight: "700",
        color: theme?.palette?.primaryText?.[200],
        textAlign: "center"
      },
      "& .myBetValue": {
        fontSize: "14px",
        fontWeight: "700",
        color: theme?.palette?.primaryText?.[100],
        textAlign: "center",

        [theme.breakpoints.down(1199)]: {
          fontSize: "12px"
        }
      },
      "& .won": {
        color: theme?.palette?.myBetBtnBG?.[300],
      },
      "& .loss": {
        color: theme?.palette?.myBetBtnBG?.[500],
      }
    },

    "& .betbtnwrap": {
      display: "flex",
      flexDirection: "row-reverse",
      gap: "5px",
      [theme.breakpoints.down(1199)]: {
        display: "block"
      }
    },
    "& .betStatusbtn": {
      display: "flex",
      justifyContent: "end",
      gap: "8px",
      [theme.breakpoints.down(1199)]: {
        justifyContent: "center",
        marginTop: "8px"
      },
      "& button": {
        fontSize: "12px",
        whiteSpace: "nowrap",
        "&:hover":{
          background:"#212532"
        }
      },
      "& .betwinBtn": {
        borderRadius: "10px",
        background: theme?.palette?.myBetBtnBG?.[300],
        color: theme?.palette?.secondaryText?.[200],
        fontWeight: "700",
        padding: "6px 10px",
        minWidth: "100px",
        [theme.breakpoints.down(1199)]: {
          width: "50%"
        }
      },
      "& .betlossBtn": {
        borderRadius: "10px",
        background:theme?.palette?.myBetBtnBG?.[500],
        color: theme?.palette?.secondaryText?.[200],
        fontWeight: "700",
        padding: "6px 10px",
        minWidth: "100px",
        [theme.breakpoints.down(1199)]: {
          width: "50%"
        }
      },
      "& .betinGameBtn": {
        borderRadius: "10px",
        background: theme?.palette?.myBetBtnBG?.[400],
        fontSize: "12px",
        color: theme?.palette?.secondaryText?.[200],
        fontWeight: "700",
        padding: "6px 10px",
        minWidth: "100px",
        [theme.breakpoints.down(1199)]: {
          width: "50%",
          marginTop: "8px"
        }
      }
    },
    "& .viewEventBtn": {
      display: "none",
      borderRadius: "10px",
      background:theme?.palette?.primaryBG?.[300],
      color: theme?.palette?.primaryText?.[100],
      fontWeight: "700",
      width: "50%",
      padding: "6px 10px",
      [theme.breakpoints.down("md")]: {
        display: "flex",
        justifyContent: "center"
      }
    },
    "& .cashout": {
      background:theme?.palette?.myBetBtnBG?.[600],
      borderRadius: "10px",
      fontSize: "12px",
      color: theme?.palette?.secondaryText?.[200],
      fontWeight: "700",
      padding: "6px 10px",
      minWidth: "100px",
      [theme.breakpoints.down(1199)]: {
        width: "50%"
      }
    },
    "& .betcashoutBtn": {
      borderRadius: "10px",
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
      fontWeight: "700",
      padding: "6px 10px",
      fontSize: "12px",
      [theme.breakpoints.down(1199)]: {
        width: "100%",
        marginTop: "8px"
      }
    },
    "& .betDetails": {
      display: "flex",
      alignItems: "center",
      flexDirection: "column",
      margin: "10px",
      gap: "10px",
      "& .matchDetails": {
        fontSize: "14px",
        fontWeight: "400",
        color: theme?.palette?.primaryText?.[200],
        textAlign: "center",
        display: "flex",
        alignItems: "center",
        "& img": {
          margin: "0 5px",
          width: "7px"
        },
        "& span": {
          color: theme?.palette?.btnPrimary,
        },
        "& .sportimg": {
          width: "1rem",
          height: "1rem"
        }
      },
      "& .matchName": {
        display: "flex",
        gap: "8px",
        alignItems: "center",
        color: theme?.palette?.primaryText?.[100],
        "& .MuiTypography-root": {
          display: "flex",
          alignItems: "center",
          fontWeight: "700",
          [theme.breakpoints.down("md")]: {
            fontSize: "12px"
          },
          "& img": {
            margin: "0 5px",
            maxWidth: "25px",
            minWidth: "25px",
            minHeight: "25px",
            maxHeight: "25px"
          }
        }
      }
    },
    "& .expandArrow": {
      display: "block",
      [theme.breakpoints.down("md")]: {
        display: "none"
      }
    }
  },

  "& mobileCashoutBtn": {
    "& .betcashoutButn": {
      borderRadius: "25px",
      background:theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
      fontWeight: "700",
      padding: "6px 10px"
    }
  },
  betId: {
    paddingRight: "0.625rem",
    borderRight: `1px solid ${theme?.palette?.primaryText?.[100]}`,
    "& .MuiTypography-body1": {
      fontSize: "0.875rem",
      color:theme?.palette?.btnPrimary,
      [theme.breakpoints.down("md")]: {
        fontSize: "0.625rem"
      },
      "& span": {
        paddingLeft: "0.313rem"
      }
    }
  },
  paginationWrap: {
    margin: "10px 0",
    display: "flex",
    justifyContent: "center"
  },
  resultFilterLeft: {
    display: "flex",
    alignItems: "center",
    [theme.breakpoints.down("md")]: {
      overflowX: "auto",
      whiteSpace: "nowrap",
      marginBottom: "1rem"
    }
  },
  skeletonWrap: {
    width: "100%",
    height: "50px",
    marginTop: "0.625rem"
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
    padding: "1.313rem",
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
  cashoutBetCardWrap: {
    maxHeight: "400px",
    overflowY: "auto",
    padding: "0 0.625rem"
  },
  skeletonWrap2: {
    width: "100%",
    height: "73px",
    marginTop: "0.625rem"
  },
  totalStake: {
    padding: "0.313rem 0.625rem",
    "& .MuiTypography-body1": {
      [theme.breakpoints.down("sm")]: {
        fontSize: "0.75rem"
      },
      "& span": {
        padding: "0 0.313rem",
        fontWeight: "600",
        [theme.breakpoints.down("sm")]: {
          fontSize: "0.75rem"
        }
      }
    }
  },
  quickModal: {
    "& .MuiPaper-root": {
      maxWidth: "400px",
      background:"#121418",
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
  paginationIconWrap: {
    "&.MuiButtonBase-root": {
      background:theme?.palette?.primaryBG?.[400],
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
  cashoutBtnLoader: {
    color: theme?.palette?.secondaryText?.[200]
  },
  cashoutconfirmLoader: {
    color: theme?.palette?.primaryText?.[100]
  },
  noBetsAvailable:{
    color:theme?.palette?.primaryText?.[100]
  },
  betTypeStatus:{
    color: "#000 !important",
    padding: "6px 10px !important",
    fontSize: "12px !important",
    background: "#ffd200 !important",
    fontWeight: "700 !important",
    borderRadius: "10px !important"
}
  
}));
