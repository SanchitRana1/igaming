import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import SportsbookOddsWrapper from '../../../components/Common_Sections/SportsbookOddsSection/style';
// import BetsTableSection from '../../Casino/BetsTableSection';
import Prematches from '../Home/Prematches';
import SportsbookHomeWrapper from '../SportsEvent/style';
import { getSportsAllStart } from '../../../redux-saga/sportsbook/sport/sport.redux';

const Index = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  //   const { sportId, tournamentId } = useParams();
  useEffect(() => {
    if (location.pathname === '/sportsbook/prematch') dispatch(getSportsAllStart());
  }, [dispatch, location.pathname]);
  return (
    <SportsbookHomeWrapper>
      <Box className="sportsbook-home-page-wrap">
        <Box className="sportsbook-home-section">
          <Box className="sportsbook-home-wrap">
            <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
              <Prematches />
              {/* <BetsTableSection /> */}
            </SportsbookOddsWrapper>
          </Box>
        </Box>
      </Box>
    </SportsbookHomeWrapper>
  );
};

export default Index;
