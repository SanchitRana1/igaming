import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({

    providerWrapper:{
       maxWidth:"15%",
        background:"black",
       borderRadius:"5px",
       margin:"20px",
       padding:"10px",
       [theme.breakpoints.down('xl')]: {
        maxWidth:"20%",
    },
    [theme.breakpoints.down('md')]: {
        maxWidth:"30%",
    },
    [theme.breakpoints.down('sm')]: {
        maxWidth:"40%",
    },
       "& img":{
        objectFit:"scale-down",
        width:"100%",
        height:"135px",
        padding:"10px",
        border:"2px solid",
        borderRadius:"8px"
       }
    },
    proivderWrap:{
        margin:"20px",        
        "& .MuiTypography-root":{
        fontWeight:"500"
        }
    },
    // gambarWrapper:{
    //     marginLeft:"16px"
    // }

    
}))