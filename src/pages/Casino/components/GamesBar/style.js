import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  // activeItem: {
  //   cursor: "pointer",
  //   padding: ".6rem 1rem !important",
  //   borderRadius: "3rem",
  //   "&:hover": {
  //     background: "#1f2330 !important",
  //   }

  // },
  sportsBookSubHeaderRight: {
    marginTop:"8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "left",
    padding: "10px 12px",
    background: "#2b2e3b",
    width: "max-content",
    borderRadius: "10px",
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
      gap:"10px",
      // padding: "0 0.625rem 0 0",
      // "& img,svg": {
      //   marginRight: "0.3125rem"
      // },
      "& .MuiTypography-body1": {
        fontSize: "0.875rem",
        fontWeight: "700",
        // paddingLeft: "6px",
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
    [theme.breakpoints.down("md")]: {
      display:"flex",
      alignItems:"center"
    },
    "&:hover": {
      background: "#1f2330 !important",
    }
  },
  favouriteImg: {
    height: "20px",
    width: "20px"
  },
  activeLink: {
    color: `${theme?.palette?.primary2?.color} !important`,
    "& img":{
background:"yellow !important"
    }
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
    justifyContent: "start",
    // flexWrap: "wrap",
    rowGap: "0.5rem",
    overflowY: "auto",
    background:"#2b2e3b",
    borderRadius:"10px",
    [theme.breakpoints.down("lg")]: {
      justifyContent: "start",
      marginBottom:"12px"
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
    // maxWidth: "25%",
    // minWidth: "25%",
    justifyContent: "center",
    display: "flex",
    alignItems: "center",
    // minHeight: "70px",
    [theme.breakpoints.up("lg")]: {
      maxWidth: "15%",
      minWidth: "15%"
    },
    [theme.breakpoints.up("xl")]: {
      maxWidth: "12%",
      minWidth: "12%"
    },
    "& .MuiButtonBase-root": {
      padding: ".6rem 1rem",
      gap:"0.5rem",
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
    // flexDirection: "column",
    rowGap: "0.5rem",
    "& .MuiTypography-root": {
      // fontFamily: "Poppins",
      fontSize: "14px",
      fontWeight: "700",
      textTransform: "capitalize",
      lineHeight: "15px",
      letterSpacing: "0em",
      textAlign: "center",
      color: theme?.palette?.primaryText?.[100],
      maxWidth: "100%",
      textWrap: "wrap",
      whiteSpace:"nowrap"
    }
  },
  categoryImage:{
   display:"flex",
   gap:"10px",
   alignItems:"center",
   marginTop:"0.25rem !important",
   lineHeight:"0.875rem",
   whiteSpace:"noWrap"
  },  
  liveGames:{
"& .MuiSvgIcon-root":{
  color:"#fff"
}
  },
  casinoHome:{
    "& .MuiSvgIcon-root":{
      color:"yellow !important"
    }
      },
  activeImage:{
    background:"#ffd200 !important"
  },
  activeImg:{
    display:"flex",
    alignItems:"center",
    gap:"10px"
  }
}));
