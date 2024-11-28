import React from 'react'
import {Grid ,Button} from '@mui/material'
import { useNavigate } from 'react-router-dom';
import CookieIcon from '@mui/icons-material/Cookie';
// eslint-disable-next-line import/no-extraneous-dependencies
import useStyles from './Cookies.style';

const Cookie = ({setShowCookies, browserCookies}) => {
    const classes = useStyles()
    const navigate = useNavigate()

return(
<div>
<Grid className={classes.cookiesWrap}>
    <Grid className={classes.cookeyContainer}>
        <CookieIcon  className={classes.cookyImage}/>
<p className={classes.cookieMessage} >
We use cookies to help deliver you the best experience possible.
</p>
<Grid className={classes.btnWrapper}>
    {/* <Button className={classes.primaryButton}>
        Learn More
    </Button> */}
    <Button className={classes.secondaryButton} onClick={()=>{
        browserCookies.set('z50', `${window.location.pathname}`, {path: `${window.location.pathname}`})
        setShowCookies(false)
    }}>
       Accept
    </Button>
    <Button 
    onClick={()=>window.open("/cms/cookie-policy", "_blank")}
    className={classes.secondaryButton}>
        Learn More
    </Button>
    </Grid>
    </Grid>
</Grid>
</div>
) 
    // <h1 style={{color:"white" ,position:"absolute" ,  zIndex:"999999999999999999"}}>asdfasdfasdfasdfasdfsadfsdf</h1>
  }

export default Cookie