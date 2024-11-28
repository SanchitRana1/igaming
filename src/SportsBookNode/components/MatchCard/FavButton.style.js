import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  circulerLoader: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    "& .MuiCircularProgress-root": {
      color: theme?.palette?.primary2?.color,
      marginRight: "0.7rem",
      marginBottom: "0.3rem",
      position: "absolute"
    }
  }
}));
