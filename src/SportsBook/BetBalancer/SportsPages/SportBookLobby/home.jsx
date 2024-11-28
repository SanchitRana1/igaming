import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@mui/material/index';
// import { getSports } from 'SportsBook/BetBalancer/Store/thunk/sports.thunk';
import { selectPreMatchSport } from 'SportsBook/BetBalancer/Store/slice/sports.slice';
import { SPORTS_PROVIDER_ID } from 'SportsBook/BetBalancer/Helper/sports.config';
import TopSportsBar from './TopSportsBar/index';
import MatchesContainer from './MatchesContainer';
import { SportsBookContainer } from './style';
import Banner from '../Banner/index';
import OddsType from './OddsType/index';
import Betslip from '../Betslip/index';

const SportBookLobby = () => {
  const dispatch = useDispatch();
  const { showSideNav } = useSelector((state) => state?.settings);

  useEffect(() => {
    // dispatch(getSports());
    dispatch(selectPreMatchSport(SPORTS_PROVIDER_ID.SOCCER));
  }, []);

  return (
    <SportsBookContainer>
      <section className={`${!showSideNav ? 'sidebar-close' : ''}`}>
        <div className="sports-custom-spacer">
          <TopSportsBar />

          <Banner />

          <MatchesContainer />

          <OddsType />

          {/* <FeaturedMatches /> */}
        </div>

        <Grid className="betslipSection">
          <Betslip />
        </Grid>
      </section>
    </SportsBookContainer>
  );
};

export default SportBookLobby;
