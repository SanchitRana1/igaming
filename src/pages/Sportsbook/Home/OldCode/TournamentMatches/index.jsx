import React, { useEffect } from 'react';
import { Accordion, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import SportsbookListWrapper from './style';
// import CustomCheckbox from '../../../components/common-ui/CustomCheckbox/CustomCheckbox';
import TournamentDetail from './TournamentDetail';
import Matches from '../Matches';
import { closeEventsSocket, resetTournamentMatches } from '../../../../redux-saga/sportsbook/matches/matches.redux';
import { resetTournament } from '../../../../redux-saga/sportsbook/tournament/tournament.redux';
import Tournament from './Tournament';

const TournamentMatches = ({ matchesRef }) => {
  const dispatch = useDispatch();
  const tournamentMatches = useSelector((state) => state.sportsbook.matches.tournamentMatches);
  const tournamentMatchLoading = useSelector((state) => state.sportsbook.tournament.tournamentMatchLoading);

  useEffect(() => {
    matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [ tournamentMatchLoading, matchesRef ]);

  useEffect(
    () => () => {
      dispatch(resetTournamentMatches());
      dispatch(resetTournament());
      dispatch(closeEventsSocket({ tournamentSocket: 'OFF' }));
    },
    [ dispatch ]
  );

  return (
    <SportsbookListWrapper>
      {tournamentMatchLoading ? (
        <Box className="sportsbook-list-wrap">
          <Accordion defaultExpanded>
            <TournamentDetail loading={tournamentMatchLoading} />
            <Matches loading={tournamentMatchLoading} filterType="tournament" />
          </Accordion>
        </Box>
      ) : null}

      {tournamentMatches.length
        ? tournamentMatches.map((tournament) => <Tournament tournament={tournament} key={tournament.tournamentId} />)
        : null}
    </SportsbookListWrapper>
  );
};

export default TournamentMatches;
