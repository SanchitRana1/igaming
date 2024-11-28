import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  btnPrimary: {
    borderRadius: "0.625rem",
    padding: "0.5rem 0.9375rem",
    background: theme?.palette?.primaryBG?.[400],
    color: theme?.palette?.primaryText?.[100],
    "&:hover": {
      background: theme?.palette?.secondaryBG?.main,
      color: theme?.palette?.secondaryText?.[200]
    },
    [theme.breakpoints.down("md")]: {
      fontSize: "0.675rem"
    }
  },
  singleSearch: {
    // padding: "0 2rem",
    marginBottom: "10px",
    position: "sticky",
    zIndex: "2",
    background: "Transparent",
    // paddingBottom: "5px",
    top: "70px",
    marginTop: "16px !important",
    [theme.breakpoints.down("xl")]: {
      padding: "0",
      top: "70px",
      paddingBottom: "10px"
    },
    [theme.breakpoints.down("lg")]: {
      padding: "0",
      top: "70px",
      paddingBottom: "10px"
    },
    [theme.breakpoints.down("md")]: {
      padding: "0",
      top: "70px",
      paddingBottom: "10px"
    },
    [theme.breakpoints.down("sm")]: {
      padding: "0",
      top: "70px",
      paddingBottom: "5px"
    },
    "& .MuiButtonBase-root": {
      width: "100%",
      textTransform: "capitalize",
      fontWeight: "600",
      padding: "2px",
      color: theme?.palette?.primaryText?.[100],
      fontSize: "16px",
      "&:hover": {
        background: theme?.palette?.primaryBG?.[400]
      }
    }
  },

  sportsSearchWrap: {
    width: "100%",
    position: "relative",
    "& .MuiFormControl-root": {
      width: "100%"
    },
    "& .MuiInputBase-root": {
      borderRadius: "0.625rem",
      background: theme?.palette?.primaryBG?.[400],
      padding: "0",
      height: "auto",
      "& .MuiInputBase-input": {
        padding: "0.625rem 0.625rem 0.625rem 2.5rem",
        width:"90% !important",
        [theme.breakpoints.down("lg")]: {
         width:"80% !important"
        },
        [theme.breakpoints.down("lg")]: {
          width:"77% !important"
         }
      }
    },
    "& img": {
      position: "absolute",
      left: "0.9rem",
      top: "0.8rem"
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: `${theme?.palette?.primaryBG?.[300]} !important`
    }
  },
  sportsSearchContent: {
    position: "relative",
    display: "flex",
    "& input::placeholder": {
      color: `${theme?.palette?.primaryText?.[100]} !important`
    }

  },
  searchClose: {
    fontSize: "20px",
    color: theme?.palette?.primaryText?.[100],
    padding: "5px 5px",
    position: "absolute",
    right: "2px",
    textAlign: "center",
    cursor: "pointer",
    "MuiButtonBase-root": {
      background: "#1a1d29 !important",
    }
  }
}));
