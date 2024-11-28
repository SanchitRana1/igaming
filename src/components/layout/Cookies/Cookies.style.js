import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  cookiesWrap: {
    border: "1px solid black",
    borderRadius:"5px",
    display: "flex",
    justifyContent: "center",
    /* margin-top: 50%; */
    zIndex: 9999,
    position: "fixed",
    background: "#121418",
    left:"0px",
    bottom:"12px",
    right:"0px",
    margin:"auto",
    maxWidth:"900px",
    color: "white",
    height: "80px",
    alignItems:"center",
    padding: "10px 0px",
    [theme.breakpoints.down("361")]: {
        height:"100px"
      }

  },
  cookieMessage:{
    color:"white",
     zIndex:"99999",
     marginTop:"14px",
     [theme.breakpoints.down("sm")]: {
       fontSize:"13px !important"
      }
  },
  cookeyContainer:{
    display: "flex",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",

},
primaryButton:{
    textTransform:"unset",
    width: "7.5rem ",
    backgroundColor:" #2a2e38 !important",
    color: "inherit !important",
    fontWeight:"normal !important",
    '& .MuiButton-root': {
    fontSize: "0.875rem !important",
    textTransform: "none",
    color:"white !important"
    }
    
   
},
secondaryButton:{
    textTransform:"unset !important",
    width: "7.5rem ",
    backgroundColor:" #ffd200 !important",
    color: "#000 !important",
    fontWeight:"500 !important",
    '& .MuiButton-root': {
    fontSize: "0.875rem !important",
    textTransform: "none",
    color:"#000 !important"
    },    
    [theme.breakpoints.down("sm")]: {
      width:"20px",
      fontSize:"11px !important",
        fontWeight:"600 !important", 
       '& .MuiButton-root': {
        fontSize:"11px",
        fontWeight:"600 !important",    
      }   }
},
cookyImage:{
    marginRight:"5px",
    color:"yellow",
},
btnWrapper:{
    display: "flex",
    gap: "10px",
    padding: "10px 24px",
}
}
))