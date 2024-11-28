import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  hideAccordian: {
    display: "none"
  },
  sportSkeltonContainer: {
    maxWidth: "100%",
    flexWrap: "nowrap",
    paddingBottom: "1.125rem",
    overflowX: "auto",
    columnGap: "0.3rem"
  },
  sportSkelton: {
    width: "89px",
    minWidth: "89px",
    height: "37px"
  },
  stakePlaceBetBtn: {
    width: "100%",
    bottom: "48px",
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    padding: "0 15px"
  },
  sportsContentWrap: {
    position: "relative"
  },
  finalScore: {
    "&.MuiTypography-body1": {
      backgroundColor: theme?.palette?.primaryBG?.[300],
      padding: "5px 12px",

      borderRadius: "10px",
      color: theme?.palette?.primaryText?.[100],
      fontSize: "0.75rem",
      margin: "4px 10px"
    }
  },
  liveScore: {
    display: "flex",
    justifyContent: "right",
    position: "relative",

    alignItems: "center",
    overflowX: "auto",
    "& .MuiTypography-body1": {
      fontWeight: "600",
      padding: "6px 12px",
      borderRadius: "10px",
      fontSize: "0.75rem",
      margin: "4px 2px",
      width: "32px"
    },
    "&::-webkit-scrollbar": {
      height: "4px"
    }
    // [theme.breakpoints.down("sm")]: {
    //   width: "100%"
    // }
  },
  scoreNameWrap: {
    display: "flex",
    alignItems: "center",
    "& img": {
      width: "1.25rem",
      height: "1.25rem",
      marginRight: "0.6rem"
    },
    "& .MuiTypography-body1": {
      fontWeight: "600",
      fontSize: "14px",
      margin: "6px 0",
      textOverflow: "ellipsis",
      whiteSpace: "no-wrap",
      overflow: "hidden"
    }
  },
  matchLiveStatus: {
    display: "flex",
    fontWeight: "600",
    fontSize: "12px",
    justifyContent: "center",
    color: theme?.palette?.secondaryText?.[100],
    margin: "0.5rem 0",
    "& img": {
      marginLeft: "8px"
    }
  },
  topBannerWrap: {
    display: "inline-block",
    "& img": {
      marginLeft: "5px",
      marginRight: "5px",
      minWidth: "151px",
      width: "151px",
      height: "224px",
      [theme.breakpoints.down("md")]: {
        marginLeft: "5px",
        marginRight: "5px",
        minWidth: "60px",
        width: "100px !important",
        height: "100px !important"
      },
      borderRadius: "0.8rem"
    },
    [theme.breakpoints.down("md")]: {
      marginRight: "4px",
      width: "100px",
      height: "100px"
    },
    [theme.breakpoints.down("sm")]: {
      marginRight: "8px",
      width: "100px",
      height: "100px"
    }
  },
  bannerbtn: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: `${theme?.palette?.primaryBG?.[400]} !important`,
    color: `${theme?.palette?.primaryText?.[100]}!important`,
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "&:hover": {
      color: `${theme?.palette?.secondaryText?.[200]} !important`,
      background: `${theme?.palette?.secondaryBG?.main} !important`,
    }
  },

  btnPrimary: {
    borderRadius: "0.625rem !important",
    padding: "0.5rem 0.9375rem !important",
    background: `${theme?.palette?.primaryBG?.[300]} !important`,
    color: `${theme?.palette?.primaryText?.[100]} !important`,
    [theme.breakpoints.up("md")]: {
      "&:hover": {
        background: `${theme?.palette?.secondaryBG?.main}`,
        color: theme?.palette?.secondaryText?.[200],
        "& img": {
          filter: "invert(0) !important"
        }
      }
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  btnPrimaryActive: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    ".MuiButtonBase-root img": {
      filter: "invert(1) !important"
    },
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
      "& img": {
        filter: "invert(0) !important"
      }
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "& svg": {
      fill: theme?.palette?.primary?.[300]
    }
  },
  sportsContentTopBtnSection: {
    padding: "0.313rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
    "& .MuiButtonBase-root": {
      marginRight: "0.625rem",
      position: "relative",
      textTransform: "capitalize",
      fontSize: "0.775rem",
      fontWeight: "600",
      minHeight: "40px",
      minWidth: "120px",
      textAlign: "center",
      "& img": {
        marginRight: "0.3125rem",
        "&:nth-child(2)": {
          [theme.breakpoints.down("md")]: {
            display: "none"
          }
        },
        [theme.breakpoints.down("md")]: {
          marginRight: "0.625rem",
          width: "20px",
          height: "20px"
        }
      },
      "&:hover": {
        color: theme?.palette?.secondaryText?.[100],
        background: "#1d0b27",
        "& img": {
          "&:nth-child(2)": {
            display: "block",
            [theme.breakpoints.down("md")]: {
              display: "none"
            }
          }
        }
      },
      [theme.breakpoints.down("md")]: {
        fontSize: "0.675rem",
        display: "flex",
        alignItems: "center",
        marginRight: "0.275rem",
        padding: "0.3125rem 0.4375rem",
        whiteSpace: "nowrap"
      },
      "& span": {
        [theme.breakpoints.down("md")]: {
          display: "block",
          fontWeight: "700"
        }
      }
    },
    [theme.breakpoints.down("md")]: {
      padding: "0px 10px",
      justifyContent: "start",
      marginBottom: "0rem",

    },
    "& a": {
      textDecoration: "none",
      minWidth: "120px",
      marginRight: "0.275rem"
    }
  },
  sportsContentTopBtnWrapWeb: {
    display: "flex",
    padding: "22px 16px 0px 0px",
    // paddingBottom: "1rem",
    // paddingTop: "0.7rem",
    // paddingLeft: "0",
    [theme.breakpoints.down("md")]: {
      display: "none"
    },
    "& img": {
      marginRight: "0.513rem",
      width: "24px",
      height: "24px"
    },
    "& .MuiButton-root": {
      textTransform: "capitalize",
      fontWeight: "700",
      marginRight: "0.313rem",
      lineHeight: "1",
      marginTop: "1px"
    }
  },
  bannerBtnActive: {
    color: `${theme?.palette?.secondaryText?.[100]} !important`,
    "&:hover": {
      color: `${theme?.palette?.secondaryText?.[100]} !important`,
      background: `${theme?.palette?.primaryBG?.[400]} !important`,
    }
  },
  bannerLoading: {
    display: "flex",
    columnGap: "1rem",
    overflow: "auto"
  },
  sportsBanner: {
    marginBottom: '0.52rem',
    '& .slick-slider': {
      // width: ' calc(100% + 20px)',
      // margin: '0 0 0 -10px',
      // display: 'flex',
      // alignItems: 'center',
      '& .slick-arrow': {
        // display: 'none !important',
        '&::before': {
          display: 'none',
        },
      },
      // '& .slick-arrow': {
      '& .slick-prev': {
        display: "block !important",
        left: '-24px !important',
        zIndex: '1',
        cursor: 'pointer',
        // display: 'none',
        position:"absolute",
        top:"50%",
        [theme.breakpoints.down('sm')]: {
          display: "block !important",
          left: '-20px !important',
          zIndex: '1',
          cursor: 'pointer',
          position:"absolute",
          top:"50%",
        },
      },
      '& .slick-next': {
        right: '-14px !important',
        cursor: 'pointer',
        position:"absolute",
        top:"50%",
        display: "block !important",
        // display: 'none',
        [theme.breakpoints.down('sm')]: {
          display: "block !important",
          right: '-14px !important',
          cursor: 'pointer',
          position:"absolute",
          top:"50%",
        },
      },
      // },
    },

    // '& .slick-slider:hover': {
    //   '& .slick-next': {
    //     // display: 'block !important',
    //     opacity: "1",
    //     right: "-14px !important"
    //   },
    //   ' & .slick-prev': {
    //     // display: 'block !important',
    //     opacity: "1",
    //     left: "-14px !important"
    //   },
    // },


    '& .slick-slide': {
      // padding: '0px 10px',
      // width: "auto !important"
      // margin: "1px"
    },

    // "& .slick-slider":{
    //   "& .slick-list":{
    //     "& .slick-track":{
    //       gap:"1rem !important"
    //     },
    //   },

    // },

    [theme.breakpoints.up('md')]: {
      // height: "225px",
      height: '100%',
      width: '100%',
      // margin: '22px 0 0 0',
      // paddingRight:"28px",
    },
    [theme.breakpoints.down('md')]: {
      // height: "100px",
      width: '100%',
      marginBottom: '0rem',
    },

    '& img': {
      width: '100%',
      minHeight: '100%',
      height: '100%',
      borderRadius: '0.5rem',
      // objectFit: 'cover',
      transition: 'transform 0.3s ease-in-out',
      '&:hover': {
        transform: "translateY(-0.5rem)",
      },
      [theme.breakpoints.down('sm')]: {
        width: '100%',
        height: '100%',
      },
    },
    '& .slick-track': {
      // gap:"1rem",
      marginTop:"10px",
      padding:"0.425rem 0rem 0rem 0rem",
      [theme.breakpoints.up('sm')]: {
        display: 'flex',
        justifyContent: 'left',
      },

      [theme.breakpoints.down('md')]: {
        justifyContent: 'center',
        display: 'inline-flex',
        // width: "auto !important"
      },
    },

  },

  sportsAccordianFilterWrap: {
    overflowX: "auto",
    whiteSpace: "nowrap",
    paddingBottom: "1.125rem",
    marginBottom: "0.625rem 0 0 0",
    "&  .MuiButtonBase-root": {
      minWidth: "auto",
      marginRight: "0.313rem",
      fontSize: "0.775rem",
      fontWeight: "700",
      textTransform: "capitalize",
      color: "#ffff",
      background: theme?.palette?.primaryBG?.[400],
      [theme.breakpoints.down("md")]: {
        fontSize: "0.675rem",
        paddingLeft: "0.625rem",
      },
      "&.Mui-selected": {
        "& img": {
          filter: "invert(1)"
        }
      },
      "& img": {
        marginRight: "0.625rem",
        width: "1.25rem",
        height: "1.25rem"
      }
    },
    [theme.breakpoints.down("md")]: {
      overflowX: "auto",
      whiteSpace: "nowrap",
      marginBottom: "0",
    },
    "& .MuiTabScrollButton-root.Mui-disabled": {
      opacity: "0 !important",
      padding: "0px !important",
      display: "none"
    },
    "& .MuiTabScrollButton-root": {
      width: "16px",
      marginRight: "6px",
      height: "33px",
      marginLeft: "6px"
    }
  },
  sportsCardWrap: {
    backgroundColor: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    height: "100%",
    cursor: "pointer"
  },
  sportsCardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.225rem",
    padding: "0 0.625rem",
    "& .MuiTypography-root": {
      color: theme?.palette?.primaryText?.[200],
      fontSize: "12px",
      marginLeft: "0",
      maxWidth: "50%",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      [theme.breakpoints.down("md")]: {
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
    }
  },
  sportsCardHeaderRight: {
    "& img": {
      marginRight: "0",
      marginLeft: "0.313rem"
    }
  },
  sportsCardHeaderContent: {
    display: "flex",
    alignItems: "center",
    paddingTop: "0.625rem"
  },
  favouritesInnerHeading: {
    padding: "0.625rem 0",
    textAlign: "center",
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    margin: "0.625rem 0",
    "& .MuiTypography-body1": {
      fontWeight: "700",
      textAlign: "left",
      padding: "0 1rem",
      position: "relative",
      zIndex: "1"
    }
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
    padding: "0 0.625rem"
  },
  "@keyframes blink": {
    "0%": {
      opacity: 0
    },
    "49%": {
      opacity: 0
    },
    "100%": {
      opacity: 1
    }
  },
  liverMatchCardWrap: {
    height: "740px",
    minHeight: "740px",
    maxHeight: "740px",
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "12px",
    marginLeft: "1rem !important",
    [theme.breakpoints.down(1200)]: {
      marginLeft: "0rem",
      height: "660px",
      minHeight: "660px",
      maxHeight: "660px"
    }
  },

  liverMatchCard: {
    position: "relative",
    height: "100%",
    background: theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    padding: "0.625rem 0.625rem 0.625rem"
  },
  liverMatchHeading: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "0.725rem",
    "& img": {
      marginRight: "0.5rem"
    },
    "& .MuiTypography-body1": {
      fontWeight: "700",
      fontSize: "20px"
    }
  },
  prelivematchName: {
    margin: "2rem 0",
    gap: "1rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    "& span": {
      color: theme?.palette?.primaryText?.[200],
      display: "flex",
      margin: "0 10px",
      fontSize: "16px",
      textAlign: "center",
      alignItems: "center",
      maxWidth: "100%",
      "& p": {
        overflow: "hidden",
        textOverflow: "ellipsis",
        maxWidth: "100%",
        textWrap: "nowrap",
        fontSize: "14px",
        lineHeight: "18px"
      }
    },
    "& .MuiTypography-body1": {
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "700",
      letterSpacing: "0.2px"
    },
    "& img": {
      marginRight: "0.5rem"
    }
  },
  livematchName: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0.5rem 0",
    flexDirection: "column",
    "& span": {
      color: theme?.palette?.primaryText?.[200],
      display: "flex",
      overflow: "hidden",
      textOverflow: "ellipsis",
      maxWidth: "100%",
      textWrap: "nowrap",
      fontSize: "14px",
      lineHeight: "18px",
      alignItems: "center"
    },
    "& .MuiTypography-body1": {
      fontSize: "0.625rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "700",
      letterSpacing: "0.2px"
    },
    "& img": {
      width: "1.5rem !important"
    },
    "& p": {
      overflow: "hidden",
      maxWidth: "50%",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
      lineHeight: "1",
      margin: "0"
    }
  },
  livematchDateTime: {
    marginBottom: "0.725rem",
    "& .MuiTypography-body1": {
      fontSize: "1.25rem",
      color: theme?.palette?.primaryText?.[200],
      fontWeight: "700",
      textAlign: "center",
      maxWidth: "100%"
    }
  },
  livematchDetailsWrap: {
    // paddingLeft: "5px",
    paddingRight: "5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    "& .MuiButtonBase-root": {
      width: "100%",
      padding: "0",
      minWidth: "auto",
      [theme.breakpoints.down("lg")]: {
        background: theme?.palette?.primary?.[300]
      }
    }
  },
  livematchCustomCardWrap: {
    flexWrap: "nowrap",
    marginTop: "1.6rem",
    justifyContent: "space-between"
  },
  livematchDetailsCard: {
    textTransform: "capitalize",
    borderRadius: "1.5rem 0",
    textAlign: "center",
    height: "324px",
    padding: "1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexFlow: "column",
    width: "100%",
    "& .drawText": {
      marginTop: "40px",
      fontSize: "20px !important",
      lineHeight: "30px !important",
      textWrap: "nowrap"
    },
    "& .MuiTypography-body1": {
      display: "-webkit-box",
      overflow: "hidden",
      fontSize: "14px",
      maxWidth: "100%",
      wordWrap: "break-word",
      fontWeight: "700",
      lineHeight: "21px",
      textOverflow: "clip",
      WebkitBoxOrient: "vertical",
      WebkitLineClamp: "3"
    },
    "& .MuiTypography-h6": {
      fontWeight: "700",
      fontSize: "1.25rem"
    },

    [theme.breakpoints.down("lg")]: {
      height: "260px",
      width: "60% !important",
      padding: "1rem 0"
    }
  },
  imgContainer: {
    width: "80px",
    height: "80px",
    maxWidth: "80px !important",
    maxHeight: "80px",
    minHeight: "80px",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "contain"
    }
  },
  livematchCtaWrap: {
    display: "flex",
    alignItems: "center",
    margin: "1rem 0",
    height: "46px",
    minHeight: "46px",
    maxHeight: "46px",
    "& .MuiButton-root": {
      background: theme?.palette?.primaryBG?.[300],
      fontSize: "1rem",
      fontWeight: "600",
      padding: "11px 12px",
      color: theme?.palette?.primaryText?.[100],
      minWidth: "auto",
      width: "100%",
      [theme.breakpoints.down("lg")]: {
        width: "100%",
        margin: "0 2px"
      },
      "&:hover": {
        background: theme?.palette?.secondaryBG?.main,
        color: theme?.palette?.secondaryText?.[200],
      }
    },
    "& .MuiInputBase-root-MuiOutlinedInput-root": {
      "&:hover": {
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "transparent"
        }
      }
    },
    "& .MuiInputBase-root": {
      background: theme?.palette?.primaryBG?.[500],
      fontSize: "0.875rem",
      maxWidth: "7rem",
      marginRight: "0.313rem",
      height: "2.938rem",
      borderRadius: "0.625rem",
      padding: "5px 1px",
      "& .MuiInputBase-input": {
        padding: "4px",
        textAlign: "center"
      }
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "transparent"
    }
  },

  placeBetBtn: {
    height: "40px",
    maxHeight: "40px",
    minHeight: "40px",
    margin: "0.625rem 0",
    fontWeight: "700",
    textTransform: "none",
    "& .MuiButton-root": {
      background: theme?.palette?.primaryBG?.[300],
      fontSize: "0.75rem",
      padding: "0.3125rem 0.4rem",
      width: "100%",
      color: theme?.palette?.primaryText?.[100],
      fontWeight: "700",
      "&:hover": {
        background: theme?.palette?.secondaryBG?.main,
        color: theme?.palette?.secondaryText?.[150],
      }
    },
    "& .MuiButton-root.Mui-disabled": {
      color: "rgba(255, 255, 255, 0.3)",
      boxShadow: "none",
      backgroundColor: theme?.palette?.seconday?.[600]
    }
  },
  activePlaceBetBtn: {
    height: "40px",
    maxHeight: "40px",
    minHeight: "40px",
    margin: "0.625rem 0",
    "& .MuiButton-root": {
      background: theme?.palette?.secondaryBG?.main,
      fontSize: "0.75rem",
      padding: "0.3125rem 0.4rem",
      width: "100%",
      color: theme?.palette?.secondaryText?.[200],
      fontWeight: "700"
    }
  },
  liverMatchSlider: {
    height: "calc(100% - 42px)",
    "& .control-arrow": {
      height: "2.5rem",
      width: "2.5rem",
      borderRadius: "0.625rem",
      top: "auto !important",
      bottom: "-140px !important",
      background: `${theme?.palette?.primaryBG?.[300]} !important`,
      "&:before": {
        borderLeftColor: `${theme?.palette?.secondaryBG?.main} !important`,
        borderRightColor: `${theme?.palette?.secondaryBG?.main} !important`,
      }
    },
    "& .carousel.carousel-slider": {
      overflow: "visible",
      bottom: "-41px !important",
      "& .control-arrow": {
        bottom: "-11px !important"
      }
    },
    "& .control-dots": {
      display: "none"
    },
    "& .slick-list": {
      height: "100%",
      // overflowX: "auto",
      // scrollSnapType: "x mandatory",
      // scrollBehavior: "smooth",
    }
  },
  staticBetCta: {
    textAlign: "center",
    position: "relative",
    top: "16px",
    "& .MuiButtonBase-root": {
      color: `${theme?.palette?.primaryText?.[200]} !important`,
      fontWeight: "700",
      textDecoration: "underline"
    },
    [theme.breakpoints.down(1200)]: {
      top: "0px"
    }
  },
  betCta: {
    textAlign: "center",
    position: "absolute",
    bottom: "0",
    left: "50%",
    transform: "translateX(-50%)",
    "& .MuiButtonBase-root": {
      color: `${theme?.palette?.primaryText?.[200]} !important`,
      fontWeight: "700",
      textDecoration: "underline"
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
            color: theme?.palette?.secondaryText?.[100]
          }
        }
      }
    }
  },
  mobSidebarContent: {
    display: "none",
    [theme.breakpoints.down("md")]: {
      display: "flex",
      justifyContent: "start",
      overflowX: "auto",
      padding: "20px 0px 0px 0px",
      width: "100%",
      gap:"12px"
    },
    "& .MuiButtonBase-root": {
      "&:last-child": {
        marginRight: "0",
        [theme.breakpoints.down("md")]: {
          marginRight: "0.275rem"
        }
      }
    }
  },
  sportsContentLeft: {
    marginBottom: "10px",
    gap: "10px",
    display: "flex",
    height: "39px",
    "& a": {
      textDecoration: "none",
      height: "39px",
      marginRight: "0.313rem"
    }
  },

  skeleton: {
    minWidth: "150px",
    height: "150px",
    objectFit: "cover",
    marginBottom: "0.52rem",
    borderRadius: "8px",

    [theme.breakpoints.down("sm")]: {
      minWidth: "100px",
      height: "100px",
      width: "100px !important",
      margin: "0 4px"
    },
    [theme.breakpoints.down("md")]: {
      minWidth: "100px",
      height: "100px",
      width: "100px !important",
      margin: "0 4px"
    },
    [theme.breakpoints.up("md")]: {
      margin: "0 5px",
      minWidth: "150px",
      height: "150px",
      width: "150px !important"
    }
  },
  sportImages: {
    width: "16px",
    height: "16px",
    marginRight: "0.2rem"
  },
  btnNotActive: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: theme?.palette?.primaryBG?.[300],
    color: "fff",
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  arrowbutton: {
    position: "absolute",
    bottom: "0px",
    "& .slick-next:before": {
      // display: "none"
      background: "red"
    },
    "& button": {
      background: theme?.palette?.primaryBG?.[300],
      borderRadius: "10px",
      minWidth: "38px",
      padding: "13px 8px",

      "&:hover": {
        borderRadius: "10px",
        background: theme?.palette?.primaryBG?.[300],
        minWidth: "38px",
        padding: "13px 8px"
      }
    }
  },
  leftArrow: {
    left: "5px",
    zIndex: 1
  },
  rightArrow: {
    right: "5px !important"
  },
  betAmountButton: {
    columnGap: "8px",
    width: "100%",
    height: "100%",
    maxHeight: "100%",
    justifyContent: "space-between",
    display: "flex",
    "& .MuiButtonBase-root": {
      borderRadius: "8px"
    },
    [theme.breakpoints.down("md")]: {
      columnGap: "4px"
    }
  },
  lockIcon: {
    color: theme?.palette?.secondaryText?.[100],
    "&:hover": {
      color: theme?.palette?.primary?.[300]
    }
  },
  SportButtonFilter: {
    filter: "invert(1)"
  },
  btnPrimaryMobile: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: theme?.palette?.primaryBG?.[400],
    color: theme?.palette?.primaryText?.[100]
  },
  btnPrimarySportTab: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: theme?.palette?.primaryBG?.[300],
    color: theme?.palette?.primaryText?.[100],
    [theme.breakpoints.up("md")]: {
      "&:hover": {
        background: `${theme?.palette?.secondaryBG?.main} !important`,
        color: theme?.palette?.secondaryText?.[200],
        "& img": {
          filter: "invert(1) !important"
        }
      }
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  btnPrimaryActiveSportTab: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    ".MuiButtonBase-root img": {
      filter: "invert(1) !important"
    },
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200],
      "& img": {
        filter: "invert(1) !important"
      }
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "& svg": {
      fill: theme?.palette?.primary?.[300]
    }
  },
  btnPrimarySponsor: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: `${theme?.palette?.primaryBG?.[300]} !important`,
    color: `${theme?.palette?.primaryText?.[100]} !important`,
    [theme.breakpoints.up("md")]: {
      "&:hover": {
        background: `${theme?.palette?.primary?.[300]} !important`
      }
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  btnPrimaryActiveSponsor: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: `${theme?.palette?.secondaryBG?.main} !important`,
    color: `${theme?.palette?.secondaryText?.[200]} !important`,
    ".MuiButtonBase-root img": {
      filter: "invert(1) !important"
    },
    "&:hover": {
      background: theme?.palette?.primary?.[300]
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "& svg": {
      fill: theme?.palette?.primary?.[300]
    }
  },
  teamImgIcon: {
    width: "80px",
    height: "80px",
    maxWidth: "80px !important",
    maxHeight: "80px",
    minHeight: "80px",
  },
  liverMatchCardSkeleton: {
    position: "relative",
    height: "100%",
    background: "rgba(255, 255, 255, 0.13)",
    borderRadius: "0.625rem",
  },
  liverMatchSkeltonCardWrap: {
    height: "740px",
    minHeight: "740px",
    maxHeight: "740px",
    borderRadius: "12px",
    marginLeft: "1rem",
    [theme.breakpoints.down(1200)]: {
      marginLeft: "0rem",
      height: "660px",
      minHeight: "660px",
      maxHeight: "660px"
    }
  },
  sportsBookSubHeaderRight: {
    marginTop: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "left",
    padding: "10px 10px",
    background: "#2b2e3b",
    width: "max-content",
    borderRadius: "3rem",
    // padding: ".5rem",
    [theme.breakpoints.down("sm")]: {
    overflowX:"auto !important",
    width:"100% !important",
    padding:"4px 18px !important"
    },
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
        [theme.breakpoints.down("sm")]: {
          whiteSpace:"nowrap"
         }
      },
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
      // justifyContent: "space-between"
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
  sportsBookHome: {
    marginTop: "10px",
    // padding: "1rem 0 0 0"
  },
  subheaderHome: {
    marginTop: "8px"
  },
  liveGames: {
    "& .MuiSvgIcon-root": {
      color: "yellow"
    }
  },
  notActive: {
    "& .MuiSvgIcon-root": {
      color: "#ffd200"
    }
  },
  staticImage: {
    height: "250px !important"
  },
  skeletonWrap: {
    display: "flex",
    gap: "10px"
  },
  skeletonBanner: {
    // height: "250px !important",
    // width: "50% !important"
  },
  sliderSkeleton: {
    width: "100%",
    height:"100%",
    // maxWidth:"100% !important",
    // maxHeight:"375px !important",
    borderRadius:"0.5rem !important"
    // height: "498px !important"
    // height:"22vh !important"
    // [theme.breakpoints.up("xl")]: {
    //   height: "498px !important"
    // },
    // [theme.breakpoints.down("xl")]: {
    //   height: "369px !important"
    // },
    // [theme.breakpoints.down("lg")]: {
    //   height: "323px !important"
    // },
    // [theme.breakpoints.down(1000)]: {
    //   height: "270px !important"
    // },
    // [theme.breakpoints.down("md")]: {
    //   minHeight: "calc(100vh - 350px) !important",
    //   height: "calc(100vh - 350px)"
    // },
    // [theme.breakpoints.down("sm")]: {
    //   minHeight: "calc(100vh - 350px) !important",
    //   height: "calc(100vh - 350px) !important"
    // }
  },
  imagLoadHeight:{
    height:"0px !important"
  }
}));
