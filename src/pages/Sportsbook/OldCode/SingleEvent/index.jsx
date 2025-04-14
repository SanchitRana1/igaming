import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { ExtramarketWrapper } from './style';
// import MatchSlider from './MatchSlider/MatchSlider';
import { Box } from '@mui/material';
import { getSingleEventStart } from '../../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import Match from './Match';
import SportsbookMarketsWrapper from '../../SportsbookMarkets/style';
import BetsTableSection from '../../../../components/Common_Sections/BetsTableSection';

const SingleEvent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const matchId = urlParams.get('matchId');
  const isLive = urlParams.get('isLive');

  useEffect(() => {
    if (!matchId) {
      navigate('/sportsbook');
    } else {
      // dispatch(closeSingleEventSocket());
      dispatch(getSingleEventStart({ matchId, isLive }));
    }
    // dispatch(closeSingleEventSocket());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId]);

  return (
    <SportsbookMarketsWrapper className="sportsbook-markets-Wrapper">
      <Box className="sportsbook-markets-page-wrap">
        <Box className="sportsbook-markets-section">
          <Box className="sportsbook-markets-wrap">
            <Match navigate={navigate} />
            <BetsTableSection />
          </Box>
        </Box>
      </Box>
    </SportsbookMarketsWrapper>
    // <ExtramarketWrapper>
    // <Match navigate={navigate} />
    // </ExtramarketWrapper>
  );
};

export default SingleEvent;
