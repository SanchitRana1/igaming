import { Button } from '@mui/material';
import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMatchesStart } from '../../../../../redux-saga/sportsbook/matches/matches.redux';
// import { SubmitLoaderWrapper } from '../../../../../components/layout/Popup/style';

const LoadMoreBtn = ({ tournamentId }) => {
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);

  const dispatch = useDispatch();
  const page = useRef(1);
  const loadMoreTournamentMatchesLoading = useSelector(
    (state) => state.sportsbook.matches.loadMoreTournamentMatchesLoading
  );
  const handleLoadMoreButton = () => {
    page.current += 1;
    if (!loadMoreTournamentMatchesLoading?.[tournamentId]) {
      dispatch(
        getMatchesStart({
          loadMoreTournamentMatches: true,
          tournamentId,
          page: page.current,
          isLive: isLiveMatches,
        })
      );
    }
  };

  return (
    <Button
      disabled={loadMoreTournamentMatchesLoading?.[tournamentId]}
      onClick={handleLoadMoreButton}
      className="load-more-btn"
    >
      {/* {loadMoreTournamentMatchesLoading?.[ tournamentId ] ? <SubmitLoaderWrapper /> : 'Load More'} */}
    </Button>
  );
};

export default LoadMoreBtn;
