import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  dialogBox: {
    "& .MuiDialog-paperWidthsm": {
      minWidth: "100%"
    },

    "& .MuiPaper-rounded": {},

    "& .MuiDialogContent-root": {
      overflowX: "hidden",
      padding: "0px",
      background: theme?.palette?.background?.default
    }
  },
  dialogTitle: {
    display: "flex",
    justifyContent: "space-between"
  },
  closeIconWrap: {
    top: "12px",
    right: "14px",
    width: "8px",
    height: "8px",
    display: "flex",
    padding: "8px",
    position: "absolute",
    borderRadius: "100%",
    justifyContent: "center",
    alignItems: "center",
    opacity: "1",
    color: "#000",
    cursor: "pointer",
    "& .MuiSvgIcon-root": {
      fontSize: "26px",
      color: "#fff"
    },
    [theme.breakpoints.down("sm")]: {
      right: "30px",
      width: "20px",
      height: "20px",
      top: "10px"
    }
  },
  closeButton: {
    // borderRadius: "50%",
    width:"100%",
    justifyContent:"end !important",
    height: "32px",
    margin: "4px",
    overflow: "hidden",
    padding: "4px",
    borderRadius:"2px",
    // position: "absolute",
    // left: "0",
    // top: "0",
    // width: "32px",
    zIndex: "2",
    "&:hover":{
      backgroundColor:"transparent !important"
    },
    "@supports (-webkit-touch-callout: none)": {
      height: "46px !important"
    }
  },
  IOScloseBtn: {}
}));
