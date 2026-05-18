import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import SportsbookOddsWrapper from '../../../components/Common_Sections/SportsbookOddsSection/style';
import LiveMatches from '../Home/LiveMatches';
// import BetsTableSection from '../../Casino/BetsTableSection';
import { getSportsAllStart } from '../../../redux-saga/sportsbook/sport/sport.redux';
import SportsbookHomeWrapper from '../SportsEvent/style';

const LiveEventPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  //   const { sportId, tournamentId } = useParams();
  useEffect(() => {
    if (location.pathname === '/sportsbook/live') dispatch(getSportsAllStart());
  }, [dispatch, location.pathname]);

  return (
    <SportsbookHomeWrapper>
      <Box className="sportsbook-home-page-wrap">
        <Box className="sportsbook-home-section">
          <Box className="sportsbook-home-wrap">
            <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
              <Box className="sportsbook-odds-section">
                <Box className="sportsbook-odds-wrap">
                  <Box className="sportsbook-odds-box">
                    <LiveMatches />
                  </Box>
                </Box>
              </Box>
              {/* <BetsTableSection /> */}
            </SportsbookOddsWrapper>
          </Box>
        </Box>
      </Box>
    </SportsbookHomeWrapper>
  );
};

export default LiveEventPage;
