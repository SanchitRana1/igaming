import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  selectionBasedMarketContainer: {
    marginTop: "0.8rem"
  },
  selectGrid: {
    paddingTop: "4px",
    paddingRight: "4px",
    "& fieldset": {
      border: "none"
    }
  },
  select: {
    width: "100%",
    maxHeight: "37px",
    borderRadius: "0.625rem",
    background: theme?.palette?.primaryBG?.[300],
    "& .MuiSelect-select": {
      fontSize: "0.825rem",
      fontWeight: "600",
      color: theme?.palette?.primaryText?.[200],
      textTransform: "capitalize"
    }
  }
}));
