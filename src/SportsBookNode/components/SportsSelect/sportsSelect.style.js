import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  countryFilter: {
    overflowX: "auto",
    whiteSpace: "nowrap",
    padding: "0.625rem 0",
    [theme.breakpoints.up("md")]: {
      padding: "1.5rem 0.625rem 0",
    },
    "& .MuiButtonBase-root": {
      marginRight: "0.625rem",
      color:"#ffff",
      fontWeight:"700",
      "&:hover":{
        color:"#ffd200",
      },
      "& span": {
        "& img": {
          width: "0.75rem",
          marginRight: "0.313rem"
        }
      },
      "& .MuiSvgIcon-root": {
        color: theme?.palette?.secondaryText?.[100]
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
    }
  },
  btnPrimary: {
    background:  theme?.palette?.primaryBG?.[400],
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    color: theme?.palette?.primaryText?.[100],
    fontWeight: "600",
    fontSize: "0.875rem",
    textTransform: "capitalize",
    "&:hover": {
      background:theme?.palette?.secondaryBG?.main,
      color:theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    },
    "& img": {
      maxWidth: "25px",
      maxHeight: "25px",
      minWidth: "25px",
      minHeight: "25px"
    }
  },
  customDropdown: {
    "& .MuiPaper-root": {
      background:  theme?.palette?.primaryBG?.[400],
      borderRadius: "0.625rem",
      "& li": {
        "& img": {
          marginRight: "0.625rem",
          width: "25px"
        },
        "& .MuiTypography-body1": {
          fontSize: "0.75rem",
          "&:hover": {
            color:  theme?.palette?.secondaryText?.[100]
          }
        }
      }
    }
  }
}));
