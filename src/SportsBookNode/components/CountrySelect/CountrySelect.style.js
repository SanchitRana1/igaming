import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  btnPrimary: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: theme?.palette?.primaryBG?.[400],
    color: theme?.palette?.primaryText?.[100],
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: "#fff"
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "& span": {
      textTransform: "capitalize",
      marginLeft: "10px"
    }
  },

  customDropdown: {
    "& .MuiPaper-root": {
      background: `${theme?.palette?.primaryBG?.[400]} !important`,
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
  customDropdownAccordian: {
    width: "100%",
    "& .MuiPaper-root": {
      borderRadius: "0"
    },
    "& .MuiButtonBase-root": {
      minHeight: "auto",
      background: "none",
      width: "100%",
      justifyContent: "left",
      textTransform: "none",
      boxShadow: "none",
      "&:hover": {
        color: `${theme?.palette?.primaryBG?.[700]} !important`,
        background:`${theme?.palette?.secondaryText?.[100]} !important`
      }
    },
    "& .MuiAccordionSummary-content": {
      margin: "0",
      "& .MuiTypography-body1": {
        fontWeight: "600"
      }
    },
    "& .MuiTypography-root": {
      display: "flex",
      alignItems: "center",
      color:theme?.palette?.primaryText?.[100],
      "&:hover": {
        color: `${theme?.palette?.primaryBG?.[700]} !important`,
        background:`${theme?.palette?.secondaryText?.[100]} !important`
      }
    },
    "& .MuiAccordion-region": {
      marginLeft: "2.5rem",
      "& .MuiAccordionDetails-root": {
        padding: "5px",
        fontSize: "0.75rem",
        borderRadius: "0",
        "&:hover": {
          color: `${theme?.palette?.secondaryText?.[100]} !important`
        }
      }
    }
  },
  customDropdownAccordianList: {
    padding: "0"
  },
  locationName: {
    "&.MuiTypography-root": {
      // fontSize: "14px",
      // fontFamily: "Poppins",
      fontSize: "14px",
      textTransform: "capitalize",
      fontWeight: "600",
      lineHeight: "14px",
    }
  },
   countryListWrapper:{
    minWidth:"218px",
    marginTop:"10px",
    background:theme?.palette?.primaryBG?.[400],
    position:"absolute",
    top:"38px",
    padding:"16px 0px",
    borderRadius:"10px",
    overflow:"scroll",
    maxHeight:"632px",
    minHeight:"250px",
    zIndex:"1",
    [theme.breakpoints.down("md")]: {
      top:"44px",
      maxHeight:"500px",
      minHeight:"250px",
      minWidth:"218px",
    },
    [theme.breakpoints.down("md")]: {
      top:"44px",
      maxHeight:"500px",
      minHeight:"250px",
      minWidth:"218px",
    },
  },

  tournamentWrapper:{
    minWidth:"218px",
    marginTop:"10px",
    background:theme?.palette?.primaryBG?.[400],
    position:"absolute",
    top:"38px",
    padding:"16px 0px",
    borderRadius:"10px",
    overflow:"scroll",
    maxHeight:"632px",
    minHeight:"250px",
    zIndex:"1",
    [theme.breakpoints.up("lg")]: {
      left:"66% !important"
    },
    [theme.breakpoints.down("lg")]: {
      left:"12% !important",
      top:"96px !important"
    },
  },
  searchWrapper:{
    height:"40px",
    // width:"304px",
    textAlign:"center"
  },
  searchCountry:{
    padding:"0px 16px",
"& .MuiOutlinedInput-root":{
      height:"33px",
      width:"184px",
      border:"1px",
      borderRadius:"10px",
      background:"#1a1d29"
    },
    "& .MuiFormLabel-root.MuiInputLabel-root":{
      fontSize: "14px",
    width: "600px",
    fontFamily: "Poppins",
    fontWeight: 600,
    color: "#8C8989",
  lineHeight:"21px",
//   marginLeft:"48px",
  marginTop:"-9px",
    },

  },
  topCountryHeaderWrapper:{
    width:"167px",
    height:"36px",
    padding:"6px 0px",
    marginLeft:"16px",
    "& .MuiTypography-root": {
      fontFamily:"poppins",
      fontWeight:"600",
      fontSize:"17px",
      lineHeight:"24px",
      color:"#8C8989",
      display:"flex",
      gap:"8px",
      "& img": {
        marginBottom:"2px"
      }
    },
  },
  countryNotAvailable:{
    fontSize: "14px !important",
    fontWeight: "600 !important",
    color:"#Fff",
    textAlign: "start",
    padding:"0 0 0 1rem"
},
resultCountryFilter:{
  left:"33%",
  [theme.breakpoints.down("lg")]: {
    left:"28%",
  },
}
}));
