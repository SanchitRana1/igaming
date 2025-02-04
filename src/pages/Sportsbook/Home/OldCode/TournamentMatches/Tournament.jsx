import { Accordion, Box } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import TournamentDetail from './TournamentDetail';
import Matches from '../Matches';
import LoadMoreBtn from './LoadMoreBtn';

const Tournament = ({ tournament }) => {
  const { i18n } = useTranslation();
  const isMoreDataAvailable =
    !tournament?.matches?.length || 0 ? false : Number(tournament.count) > Number(tournament?.matches.length);

  return (
    <Box className="sportsbook-list-wrap">
      <Accordion defaultExpanded>
        <TournamentDetail tournamentName={tournament?.tournamentName?.[ i18n.language ] || ''} count={tournament.count} />
        <Matches matches={tournament?.matches} />
      </Accordion>
      {/* <Box className="heading-filter-box">
    <Typography variant="subtitle1">Half</Typography>
    <CustomCheckbox label="1st" labelPlacement="end" />
    <CustomCheckbox label="2st" labelPlacement="end" />
  </Box> */}
      {isMoreDataAvailable ? <LoadMoreBtn tournamentId={tournament?.tournamentId} /> : null}
    </Box>
  );
};

export default Tournament;
