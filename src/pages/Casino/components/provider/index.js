import React, { useRef } from 'react'
import volleyball from 'components/ui-kit/Icons/svg/bgaming.svg';
import {  Grid , Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import useStyles from "./provider.style"
import GamesBar from '../GamesBar/index';
import CasinoTopBanner from '../Lobby/Components/CasinoTopBanner/index';

const ProviderPage = () => {

const { casinoProviders ,casinoProvidersLoading} = useSelector((state) => state.sportbook.casino)

const classes = useStyles()
const myElementRef = useRef(null);


return (
<Grid>
{casinoProviders?.length > 0 ?casinoProviders?.map((provider)=>(
        <>
          <CasinoTopBanner />
          <Grid className={classes.gambarWrapper}>
          <GamesBar />
          </Grid>        
<Grid className={classes.proivderWrap}>
<Typography>Providers</Typography>
</Grid>
          <Grid className={classes.providerWrapper}>
      <img   src={provider?.thumbnailUrl || volleyball} alt=""  
       onError={() => {
              if (myElementRef?.current) {
                myElementRef.current.src = volleyball                 
              }
            }}
            ref={myElementRef} />
        </Grid>
        </>
    )) :   !casinoProvidersLoading && (     <div>
      <span className="d-block text-center text-muted p-4 small no-games">
        No Providers Available
           </span>  
           </div>)}
</Grid>
)
}

export default ProviderPage