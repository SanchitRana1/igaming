import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  sportbtn: {
    display: "flex",
    flexDirection: "column",
    rowGap: "0.5rem",
    "& .MuiTypography-root": {
      // fontFamily: "Poppins",
      fontSize: "10px",
      textTransform: "capitalize",
      fontWeight: "600",
      lineHeight: "15px",
      letterSpacing: "0em",
      textAlign: "center",
      color: theme?.palette?.primaryText?.[100]
    }
  },
  activeimg: {
    filter: "invert(1)"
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
  sportImages: {
    height: "25px",
    width: "25px"
  }
}));
