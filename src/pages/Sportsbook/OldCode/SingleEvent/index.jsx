import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ExtramarketWrapper } from './style';
// import MatchSlider from './MatchSlider/MatchSlider';
import { getSingleEventStart } from '../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import Match from './Match';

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
  }, [ matchId ]);

  return (
    <ExtramarketWrapper>
      {/* <MatchSlider /> */}
      <Match navigate={navigate} />
    </ExtramarketWrapper>
  );
};

export default SingleEvent;
