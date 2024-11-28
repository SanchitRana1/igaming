import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({

    filterLeft: {
        [theme.breakpoints.down(1024)]: {
          minWidth: "100%"
        }
      },
      HeadingWrap:{
        paddingLeft:"3%",
        height:"115px",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        background:"rgb(31, 35, 48)",
        color:"#fff"
      },
      heading:{
        textAlign:"center",
        display:"flex",
        alignItems:"center",
        gap:"5px",
        "& h4":{
          fontWeight:"600",
          // fontSize:"16px"
        },
        "& .MuiSvgIcon-root": {
          // height:"40px",
          // width:"40px"
         },
      },
      cardContainer:{
        textAlign:"center",
        width:"100%",
        cursor:"pointer",       
        flexGrow: 1,
        // height:"400px",
        margin:"2%",
        border:"1px solid #1a2c38",
        borderRadius:"10px", 
        background:"rgb(31, 35, 48)",
        color:"#fff",
        [theme.breakpoints.up("xl")]: {
          maxWidth:"29%"
        },
        [theme.breakpoints.up("1400")]: {
          maxWidth:"29%"
        },
        [theme.breakpoints.down("1400")]: {
          maxWidth:"45%"
        },
        [theme.breakpoints.down('600')]: {
          overflow:"hidden",
          margin:"14px",
          maxWidth:"100%",
        },
        "& h5":{
          textAlign:"center",
          paddingTop:"18px",
          height:"58px"
        },
        "& .MuiTypography-root": {     
      fontSize: "14px",
      padding:"8px"
    },
    '& .MuiButtonBase-root':{
      background:"rgba(144, 202, 249, 0.08)",
      borderRadius:"10px",
      color:"#ffd200",
      padding: "0px 6px",
      textTransform: 'capitalize',
      marginBottom:"4px"
    }
      },
      imageWrap:{
        width:"100%",
        // height:"236px",
        borderRadius:"10px 10px 0px 0px",
        
        "& img":{
           width:"100%",
           borderRadius:"10px 10px 0px 0px",
        // height:"236px",
        }
      },
      cardsWrapper:{
        padding:"20px",
        display:"flex",
        flexWrap:"wrap"
      },
      blogcardContainer:{
        textAlign:"center",
        wordBreak:"break-word",
        width:"100%",       
        marginTop:"2%",
        border:"1px solid #1a2c38",
        borderRadius:"10px", 
        background:"rgb(31, 35, 48)",
        maxWidth:"650px",
        marign: '4rem auto',
        minHeight:"calc(100vh - 33vh)",
        [theme.breakpoints.down("md")]:{
          minHeight:"calc(100vh - 55vh)",
        },
        "& h5":{
          textAlign:"center",
          paddingTop:"18px",
          color:"#fff",
          fontWeight: 600,
          fontSize: "16px"
        },
        "& .MuiTypography-root": {     
          fontSize: "16px",
          padding:"11px",
          textAlign:"center",
          display:"flex",
          fontWeight:"400",
          justifyContent:"center",
          // height:"auto",
    },
    '& .MuiButtonBase-root':{
      background:"rgba(144, 202, 249, 0.08)",
      borderRadius:"10px",
      color:"#ffd200",
      padding: "0px 6px",
      marginTop: "6px",
      textTransform: 'capitalize',
    },
    [theme.breakpoints.down("sm")]:{
      margin:"7px 8px"
    },
      },
      blogimageWrap:{
        width:"100%",
        // height:"304px",
        borderRadius:"10px 10px 0px 0px",

        // "& h5":{
        //   fontWeight: 600,
        //   fontSize: "16px"
        // },

        "& img":{
           width:"100%",
        // height:"100%",
        objectFit:"fill",
         borderRadius:"10px 10px 0px 0px",
        }
      },
      blogContentWrapper:{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        width:"100%",
        [theme.breakpoints.up("md")]:{
          // minHeight:"600px"
         },
         [theme.breakpoints.down("md")]:{
          // maxHeight:"1200px",
          "& .MuiCircularProgress-root": {
            marginTop:"250px",
           marginBottom:"250px"

          }
         },    

      },
      circularPrgsrwrpper:{
        height:"600px",
        alignItems:"center",
        justifyContent:"center",
        display:"flex"
      },
      blogDate:{
        fontSize:"12px !important"
      },
      contentWrap: {
        display: '-webkit-box',
        WebkitLineClamp: '3',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis',  
        maxHeight:'4.65rem',      /* Set line height for spacing */
        minHeight:'4.65rem',
    },
    dataContentWrap:{
      padding:"0px 25px",
      "& p":{
        color:"#fff"
      }
    },
    buttonLoadMoreWrap:{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      "& .MuiButton-root": {
       background:"#ffd200",
       color:"#000",
       width:"120px",
       height:"45px",
       textTransform:"none",
       "&:hover": {
        background:"#ffd200",
        color:"#000",
      },
     "& .MuiCircularProgress-root" : {
      color:"#000",
     }

      }
    },
    noBlogs:{
      justifyContent:"center",
      alignItems:"center",
      display:"flex",
      color:"#ffff"
    },
   
}))


// ext-transform: capitalize;
//     /* border: 2px solid; */
//     border-radius: 10px;
//     background: #ff2d;
//     color: black;
//     margin-top: 6px;
//     padding: 0px 6px;
// 
// rgba(144, 202, 249, 0.08)