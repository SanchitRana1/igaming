import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  gridContainer: {
    paddingTop: "4px",
    paddingRight: "4px"
  },
  rangeBasedMarketContainer: {
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "0.8rem"
  },

  btnContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#440073",
    borderRadius: "0.625rem",
    padding: "0.3125rem",
    maxHeight: "37px",
    paddingTop: "4px",
    paddingRight: "4px",
    marginBottom: "0.2rem"
  },
  btnCounter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: "8px",
    maxWidth: "80px",
    minWidth: "80px",
    width: "80px",
    "& .MuiButton-root": {
      fontSize: "20px",
      fontWeight: "700",
      lineHeight: "30px",
      color: "#FFD200",
      maxWidth: "auto",
      minWidth: "auto",
      width: "auto"
    },
    "& .MuiTypography-root": {
      fontSize: "0.825rem",
      fontWeight: "600",
      lineHeight: "24px"
    }
  },
  team: {
    maxWidth: "calc(100% - 80px)",
    display: "flex",
    alignItems: "center",
    columnGap: "8px",
    justifyContent: "space-between",
    "& .MuiTypography-root": {
      fontSize: "0.825rem",
      textWrap: "nowrap",
      maxWidth: "calc(100% - 20px)",
      fontWeight: "700",
      lineHeight: "16.5px",
      textOverflow: "ellipsis",
      overflow: "hidden",
      color: "#949494 !important"
    },
    "& img": {
      width: "16px",
      height: "16px"
    }
  }
}));
