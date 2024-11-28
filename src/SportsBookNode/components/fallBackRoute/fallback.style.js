import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  container: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    minHeight: "inherit",
    maxHeight: "inherit"
  },
  btnPrimary: {
    textDecoration: "none",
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
    },
    "& span": {
      textTransform: "capitalize",
      marginLeft: "10px"
    }
  }
}));
